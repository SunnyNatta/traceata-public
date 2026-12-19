// Whether this browser can hand files to the system share sheet (Save to Photos on iPhone, Files, other apps).

const EXTENSIONS: Readonly<Record<string, string>> = { 'image/jpeg': 'jpg', 'video/mp4': 'mp4' };

/** Asks about a probe file of the given type (a JPEG photo by default, an MP4 for the trip video). */
export function canShareFiles(type = 'image/jpeg'): boolean {
  try {
    return (
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [new File([new Uint8Array(1)], `a.${EXTENSIONS[type] ?? 'bin'}`, { type })] })
    );
  } catch {
    return false;
  }
}
