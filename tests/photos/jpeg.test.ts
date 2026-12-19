import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSegments, sniffFormat, writeJpeg } from '../../src/scripts/photos/jpeg';
import {
  adobeSegment,
  comSegment,
  exifSegment,
  buildTiff,
  iccSegment,
  imageData,
  jfifSegment,
  jpegWith,
  xmpSegment,
  iptcSegment,
} from './builder';

const base = new Uint8Array(readFileSync('tests/fixtures/photos/base.jpg'));
const ascii = (s: string) => new TextEncoder().encode(s);

describe('readSegments', () => {
  it('lists the segments in order with their identifiers and finds the scan', () => {
    const exif = exifSegment(buildTiff({}));
    const bytes = jpegWith(base, [
      jfifSegment(),
      exif,
      xmpSegment('<x/>'),
      iccSegment('p3'),
      iptcSegment('Paris'),
      adobeSegment(),
      comSegment('hi'),
    ]);
    const result = readSegments(bytes);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.segments.slice(0, 7).map((s) => [s.marker.toString(16), s.id])).toEqual([
      ['e0', 'JFIF\0'],
      ['e1', 'Exif\0\0'],
      ['e1', 'http://ns.adobe.com/xap/1.0/\0'],
      ['e2', 'ICC_PROFILE\0'],
      ['ed', 'Photoshop 3.0\0'],
      ['ee', 'Adobe'],
      ['fe', null],
    ]);
    expect(result.segments[1].start).toBe(2 + jfifSegment().length);
    expect(result.segments[1].length).toBe(exif.length);
    // The frame, tables and so on follow the headers, and the scan comes last.
    expect(result.segments[7].marker).toBe(imageData(base)[1]);
    expect(bytes[result.scanStart]).toBe(0xff);
    expect(bytes[result.scanStart + 1]).toBe(0xda);
  });

  it('knows extended XMP', () => {
    const ext = new Uint8Array([0xff, 0xe1, 0, 2 + 35, ...ascii('http://ns.adobe.com/xmp/extension/\0')]);
    const bytes = new Uint8Array([0xff, 0xd8, ...ext, ...imageData(base)]);
    const result = readSegments(bytes);
    expect(result.ok && result.segments[0].id).toBe('http://ns.adobe.com/xmp/extension/\0');
  });

  it('skips fill bytes between segments', () => {
    const bytes = new Uint8Array([0xff, 0xd8, 0xff, 0xff, ...jfifSegment(), ...imageData(base)]);
    const result = readSegments(bytes);
    expect(result.ok && result.segments[0].marker).toBe(0xe0);
  });

  it('counts markers without a length as two bytes', () => {
    const bytes = new Uint8Array([0xff, 0xd8, 0xff, 0x01, 0xff, 0xd0, ...imageData(base)]);
    const result = readSegments(bytes);
    expect(result.ok && result.segments.slice(0, 2).map((s) => [s.marker, s.length])).toEqual([
      [0x01, 2],
      [0xd0, 2],
    ]);
  });

  it('refuses a file that does not start with SOI', () => {
    expect(readSegments(ascii('GIF89a'))).toEqual({ ok: false, reason: 'not-jpeg' });
    expect(readSegments(new Uint8Array())).toEqual({ ok: false, reason: 'not-jpeg' });
  });

  it('calls a segment that runs past the end damaged', () => {
    const bytes = jpegWith(base, [jfifSegment()]).subarray(0, 12);
    expect(readSegments(bytes)).toEqual({ ok: false, reason: 'damaged' });
  });

  it('calls a length under 2 damaged', () => {
    expect(readSegments(new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0, 1, 0, 0]))).toEqual({
      ok: false,
      reason: 'damaged',
    });
  });

  it('calls a byte that is not a marker damaged', () => {
    expect(readSegments(new Uint8Array([0xff, 0xd8, 0x12, 0x34]))).toEqual({ ok: false, reason: 'damaged' });
  });

  it('calls a file with no scan damaged', () => {
    expect(readSegments(new Uint8Array([0xff, 0xd8, ...jfifSegment()]))).toEqual({ ok: false, reason: 'damaged' });
    expect(readSegments(new Uint8Array([0xff, 0xd8, 0xff, 0xd9]))).toEqual({ ok: false, reason: 'damaged' });
  });

  it('accepts the head of a bigger file when it is partial', () => {
    const bytes = jpegWith(base, [jfifSegment(), exifSegment(buildTiff({}))]);
    const head = bytes.subarray(0, 2 + jfifSegment().length + 10);
    expect(readSegments(head).ok).toBe(false);
    const result = readSegments(head, { partial: true });
    expect(result.ok && result.segments.map((s) => s.marker)).toEqual([0xe0]);
  });
});

describe('sniffFormat', () => {
  it.each([
    ['jpeg', [0xff, 0xd8, 0xff, 0xe0]],
    ['png', [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]],
    ['gif', [...ascii('GIF89a')]],
    ['webp', [...ascii('RIFF'), 1, 2, 3, 4, ...ascii('WEBP')]],
    ['heic', [0, 0, 0, 24, ...ascii('ftypheic')]],
    ['heic', [0, 0, 0, 24, ...ascii('ftypheix')]],
    ['heic', [0, 0, 0, 24, ...ascii('ftyphevc')]],
    ['heic', [0, 0, 0, 24, ...ascii('ftypmif1')]],
    ['other', [0, 0, 0, 24, ...ascii('ftypavif')]],
    ['other', [...ascii('%PDF-1.7')]],
    ['other', []],
  ] as const)('sees %s', (format, bytes) => {
    expect(sniffFormat(Uint8Array.from(bytes))).toBe(format);
  });
});

describe('writeJpeg', () => {
  it('joins the parts in order', () => {
    expect([...writeJpeg([Uint8Array.of(1, 2), Uint8Array.of(), Uint8Array.of(3)])]).toEqual([1, 2, 3]);
  });
});
