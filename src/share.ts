import { downloadBlob } from './download';
import { Palette } from './theme';

export type ShareCardData = {
  topic: string;
  front: string;
  back: string;
  why: string;
  source: string;
  footer: string;
};

export type ShareOutcome = 'shared' | 'downloaded' | 'failed' | 'cancelled';

export const SHARE_W = 1080;
export const SHARE_H = 1350;

// Breaks text into lines that fit maxWidth, using the given width measure.
export function wrapLines(text: string, maxWidth: number, measure: (s: string) => number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (!line || measure(next) <= maxWidth) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

type Block = { text: string; size: number; weight: number; color: string; lh: number };

function paint(ctx: CanvasRenderingContext2D, blocks: Block[], scale: number): void {
  const margin = 96;
  const width = SHARE_W - margin * 2;
  const footerSpace = 84;
  const available = SHARE_H - margin * 2 - footerSpace;
  const laid = blocks.map(b => {
    const size = Math.round(b.size * scale);
    ctx.font = `${b.weight} ${size}px ${FONT}`;
    return { ...b, size, lines: wrapLines(b.text, width, s => ctx.measureText(s).width) };
  });
  const gap = Math.round(30 * scale);
  const height = (list: typeof laid) => list.reduce((sum, b) => sum + b.lines.length * b.size * b.lh, 0) + gap * (list.length - 1);
  let list = laid;
  // Shrink in small steps until the card fits above the footer.
  for (let s = scale; s > 0.5 && height(list) > available; s -= 0.06) {
    const sizeScale = s - 0.06;
    list = blocks.map(b => {
      const size = Math.round(b.size * sizeScale);
      ctx.font = `${b.weight} ${size}px ${FONT}`;
      return { ...b, size, lines: wrapLines(b.text, width, m => ctx.measureText(m).width) };
    });
  }
  ctx.textBaseline = 'top';
  let y = margin;
  for (const b of list) {
    ctx.fillStyle = b.color;
    ctx.font = `${b.weight} ${b.size}px ${FONT}`;
    const lineHeight = b.size * b.lh;
    for (const line of b.lines) {
      ctx.fillText(line, margin, y);
      y += lineHeight;
    }
    y += gap;
  }
}

async function renderCard(card: ShareCardData, palette: Palette): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = SHARE_W;
    canvas.height = SHARE_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, SHARE_W, SHARE_H);
    ctx.fillStyle = palette.accent;
    ctx.fillRect(96, 64, 72, 6);
    const blocks: Block[] = [
      { text: card.topic.toUpperCase(), size: 28, weight: 600, color: palette.accent, lh: 1.4 },
      { text: card.front, size: 58, weight: 600, color: palette.text, lh: 1.3 },
      { text: card.back, size: 46, weight: 500, color: palette.text, lh: 1.35 },
      { text: card.why, size: 33, weight: 400, color: palette.muted, lh: 1.4 },
      { text: card.source, size: 25, weight: 400, color: palette.muted, lh: 1.4 },
    ];
    paint(ctx, blocks, 1);
    ctx.fillStyle = palette.accent;
    ctx.font = `600 30px ${FONT}`;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(card.footer, 96, SHARE_H - 72);
    return await new Promise<Blob | null>(resolve => {
      canvas.toBlob(blob => resolve(blob), 'image/png');
    });
  } catch {
    return null;
  }
}

type ShareNavigator = Navigator & {
  canShare?: (data: { files?: File[] }) => boolean;
  share?: (data: { files?: File[]; title?: string }) => Promise<void>;
};

// Shares the card as a PNG with the system share sheet when the browser offers it.
// Without share support the image is downloaded as a file.
export async function shareCardImage(card: ShareCardData, palette: Palette, filename: string): Promise<ShareOutcome> {
  const blob = await renderCard(card, palette);
  if (!blob) return 'failed';
  const nav = (typeof navigator !== 'undefined' ? navigator : null) as ShareNavigator | null;
  if (nav && typeof nav.share === 'function' && typeof nav.canShare === 'function') {
    let can = false;
    try {
      can = nav.canShare({ files: [new File([blob], filename, { type: 'image/png' })] });
    } catch {
      can = false;
    }
    if (can) {
      try {
        await nav.share({ files: [new File([blob], filename, { type: 'image/png' })], title: card.footer });
        return 'shared';
      } catch (err) {
        if (err && (err as { name?: string }).name === 'AbortError') return 'cancelled';
      }
    }
  }
  return downloadBlob(filename, blob) ? 'downloaded' : 'failed';
}
