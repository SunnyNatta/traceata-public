// The MP4: WebCodecs (H.264) driven by Mediabunny, which writes the container. Loaded on demand, only when the Video
// tab opens. Runs on the main thread: MapLibre needs the DOM, a 2D canvas draws a frame in a few milliseconds and the
// encoder works on its own threads.
import type { Output } from 'mediabunny';
import { FPS, KEY_FRAME_SECONDS } from './spec';

type Mediabunny = typeof import('mediabunny');

let loaded: Promise<Mediabunny> | null = null;
/** The Mediabunny chunk, fetched once. */
export function loadMediabunny(): Promise<Mediabunny> {
  loaded ??= import('mediabunny');
  return loaded;
}

/** Whether this browser can encode H.264 at this size and bitrate. */
export async function encodable(width: number, height: number, bitrate: number): Promise<boolean> {
  if (typeof VideoEncoder === 'undefined') return false;
  try {
    const { canEncodeVideo } = await loadMediabunny();
    return await canEncodeVideo('avc', { width, height, bitrate });
  } catch {
    return false;
  }
}

/** scheduler.yield where it exists, else a MessageChannel hop (not clamped like setTimeout in a background tab). */
function yieldToPage(): Promise<void> {
  const scheduler = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (typeof scheduler?.yield === 'function') return scheduler.yield();
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close();
      resolve();
    };
    channel.port2.postMessage(null);
  });
}

export async function encode(opts: {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  frames: number;
  bitrate: number;
  draw(frame: number): void;
  onProgress(done: number): void;
  /** The last frame is drawn and written: the file is being finished. */
  onSaving(): void;
  signal: AbortSignal;
}): Promise<Blob> {
  const { BufferTarget, CanvasSource, Mp4OutputFormat, Output: OutputClass } = await loadMediabunny();
  const target = new BufferTarget();
  const output: Output = new OutputClass({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target });
  const source = new CanvasSource(opts.canvas, {
    codec: 'avc',
    bitrate: opts.bitrate,
    keyFrameInterval: KEY_FRAME_SECONDS,
  });
  output.addVideoTrack(source, { frameRate: FPS });
  const stop = () => void output.cancel();
  opts.signal.addEventListener('abort', stop, { once: true });
  try {
    await output.start();
    for (let i = 0; i < opts.frames; i++) {
      opts.signal.throwIfAborted();
      opts.draw(i);
      await source.add(i / FPS, 1 / FPS); // waits when the encoder's queue is full
      opts.onProgress((i + 1) / opts.frames);
      if (i % 4 === 3) await yieldToPage();
    }
    opts.signal.throwIfAborted();
    opts.onSaving();
    await output.finalize();
    const { buffer } = target;
    if (!buffer) throw new Error('No output');
    return new Blob([buffer], { type: 'video/mp4' });
  } catch (error) {
    // A cancel closes the output underneath the loop, which then fails in its own way: report the cancel.
    if (opts.signal.aborted) throw opts.signal.reason ?? new DOMException('Cancelled', 'AbortError');
    throw error;
  } finally {
    opts.signal.removeEventListener('abort', stop);
  }
}
