// Dev-only WCAG contrast checker.
// Compares an element's text color against the first opaque ancestor background
// and logs a console.warn when the ratio falls below the WCAG AA threshold.

type Rgb = { r: number; g: number; b: number; a: number };

function parseColor(input: string): Rgb | null {
  if (!input) return null;
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  try {
    ctx.fillStyle = "#000";
    ctx.fillStyle = input;
    const normalized = ctx.fillStyle as string;
    if (normalized.startsWith("#")) {
      const hex = normalized.slice(1);
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return { r, g, b, a: 1 };
    }
    const match = normalized.match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(",").map((v) => parseFloat(v.trim()));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
  } catch {
    return null;
  }
}

function blend(fg: Rgb, bg: Rgb): Rgb {
  const a = fg.a + bg.a * (1 - fg.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  return {
    r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
    g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
    b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
    a,
  };
}

function relLuminance({ r, g, b }: Rgb): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relLuminance(a);
  const lb = relLuminance(b);
  const [lighter, darker] = la > lb ? [la, lb] : [lb, la];
  return (lighter + 0.05) / (darker + 0.05);
}

function effectiveBackground(el: HTMLElement): Rgb {
  let current: HTMLElement | null = el;
  let accumulated: Rgb = { r: 255, g: 255, b: 255, a: 0 };
  while (current) {
    const bg = parseColor(getComputedStyle(current).backgroundColor);
    if (bg && bg.a > 0) {
      accumulated = blend(accumulated, bg);
      if (accumulated.a >= 0.999) break;
    }
    current = current.parentElement;
  }
  if (accumulated.a < 0.999) {
    const pageBg = parseColor(getComputedStyle(document.body).backgroundColor) ?? {
      r: 255,
      g: 255,
      b: 255,
      a: 1,
    };
    accumulated = blend(accumulated, pageBg);
  }
  return accumulated;
}

export function checkButtonContrast(el: HTMLElement | null, label = "button"): void {
  if (!el || typeof window === "undefined") return;
  if (!import.meta.env.DEV) return;
  // Defer to allow styles to apply.
  requestAnimationFrame(() => {
    const styles = getComputedStyle(el);
    const fgRaw = parseColor(styles.color);
    if (!fgRaw) return;
    const bgEl = effectiveBackground(el.parentElement ?? el);
    const btnBg = parseColor(styles.backgroundColor);
    const finalBg = btnBg && btnBg.a > 0 ? blend(btnBg, bgEl) : bgEl;
    const fg = fgRaw.a < 1 ? blend(fgRaw, finalBg) : fgRaw;
    const ratio = contrastRatio(fg, finalBg);
    const fontSize = parseFloat(styles.fontSize);
    const fontWeight = parseInt(styles.fontWeight, 10) || 400;
    const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
    const threshold = isLarge ? 3 : 4.5;
    if (ratio < threshold) {
      // eslint-disable-next-line no-console
      console.warn(
        `[contrast] ${label} fails WCAG AA: ratio ${ratio.toFixed(2)} (needs ${threshold}). ` +
          `text=rgb(${Math.round(fg.r)},${Math.round(fg.g)},${Math.round(fg.b)}) ` +
          `bg=rgb(${Math.round(finalBg.r)},${Math.round(finalBg.g)},${Math.round(finalBg.b)})`,
        el,
      );
    }
  });
}
