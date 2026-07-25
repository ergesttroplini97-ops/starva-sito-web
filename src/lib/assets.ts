// ============================================
// ASSET URL HELPER - GitHub Pages friendly
// ============================================
// Tutti gli asset in public/ vanno referenziati tramite assetUrl() in modo che
// funzionino sia in dev sia su GitHub Pages (base /starva-sito-web/).
// NON usare path assoluti "/..." per gli asset pubblici.

export const assetUrl = (path: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
};
