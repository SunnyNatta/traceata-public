// Saves a Blob as a file through an object URL, revoked right after the click. Nothing is sent anywhere.

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  // Revoking in the same tick can cancel the save in some browsers.
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
