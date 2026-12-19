// Reading a chosen photo in the browser, shared by the photo location tool and the workspace's Photos mode: the start
// of the file is enough for its EXIF, and the embedded thumbnail (or else the photo itself) is the picture shown.
import { orientationTransform, photoInfo, type PhotoInfo } from './exif';
import { HEAD_BYTES } from './rows';

export type Thumb = { src: string; transform: string };

/** What the first {@link HEAD_BYTES} of a photo say about it; a file that can't be read at all is "damaged". */
export async function readHead(file: File): Promise<{ info: PhotoInfo; head: Uint8Array }> {
  try {
    const head = new Uint8Array(await file.slice(0, HEAD_BYTES).arrayBuffer());
    return { info: photoInfo(head, { partial: file.size > HEAD_BYTES }), head };
  } catch {
    return { info: { ok: false, format: 'other', reason: 'damaged' }, head: new Uint8Array() };
  }
}

/** The picture for a photo: its embedded thumbnail turned the way its orientation says, else the photo itself. */
export function thumbnailFor(
  file: File,
  info: PhotoInfo,
  head: Uint8Array,
  urlFor: (blob: Blob) => string,
): Thumb | null {
  if (!info.ok) return null;
  if (info.thumbnail) {
    const { start, length } = info.thumbnail;
    const bytes = head.slice(start, start + length);
    return {
      src: urlFor(new Blob([bytes], { type: 'image/jpeg' })),
      transform: orientationTransform(info.orientation),
    };
  }
  return { src: urlFor(file), transform: 'none' };
}
