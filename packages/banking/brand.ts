export interface PortalBrand {
  logo?: string;
  name: string;
  monogram: string;
  accent: string;
}

export function portalBrand(env: Record<string, string | undefined>): PortalBrand {
  const name = (env.BRAND_NAME ?? 'Evolve Bank').trim();
  const monogram = (env.BRAND_MONOGRAM || Array.from(name).slice(0, 2).join('')).trim().toUpperCase();
  const accent = env.BRAND_ACCENT ?? '#087443';
  if (!name || [...name].length > 40 || /[\p{Cc}\p{Cf}]/u.test(name)) {
    throw new Error('BRAND_NAME must contain 1–40 printable characters');
  }
  if (!/^[\p{L}\p{N}]{1,3}$/u.test(monogram)) throw new Error('BRAND_MONOGRAM must contain 1–3 letters or numbers');
  if (!/^#[0-9a-f]{6}$/i.test(accent)) throw new Error('BRAND_ACCENT must be a six-digit hex colour');
  const channels = [1, 3, 5].map(i => {
    const value = parseInt(accent.slice(i, i + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  if (1.05 / (luminance + 0.05) < 4.5) throw new Error('BRAND_ACCENT needs at least 4.5:1 contrast with white');
  return { name, monogram, accent };
}
