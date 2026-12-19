// Whether this browser can hand files to the system share sheet (Save to Photos on iPhone, Files, other apps).

export function canShareFiles(): boolean {
  try {
    return (
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [new File([new Uint8Array(1)], 'a.jpg', { type: 'image/jpeg' })] })
    );
  } catch {
    return false;
  }
}
