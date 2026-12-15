import { isValidPdfBytes, normalizePdfFilename } from './portfolio';

export type DownloadPdfResult =
  | { ok: true }
  | { ok: false; reason: string };

export async function downloadPdfFromUrl(
  url: string,
  filename: string
): Promise<DownloadPdfResult> {
  if (!url.trim()) {
    return { ok: false, reason: 'Missing PDF path' };
  }

  const safeName = normalizePdfFilename(filename, 'Md_Touhidul_Islam_CV.pdf');

  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
      return { ok: false, reason: `HTTP ${response.status}` };
    }

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    if (!isValidPdfBytes(bytes)) {
      return { ok: false, reason: 'Invalid PDF file' };
    }

    // Use application/pdf Blob URL so browsers download directly without loading an iframe PDF viewer
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const objectUrl = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = safeName;
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 60_000);

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : 'Failed to download PDF',
    };
  }
}
