export interface ItunesMetadata {
  artworkUrl: string;
  previewUrl: string | null;
}

const cache = new Map<string, ItunesMetadata>();

/**
 * Fetches real album artwork (600x600) and 30s audio preview from the public iTunes Search API.
 * Falls back gracefully if a track is not found or the network is unavailable.
 */
export async function fetchItunesTrack(title: string, artist: string): Promise<ItunesMetadata> {
  const key = `${artist}::${title}`.toLowerCase();
  const cached = cache.get(key);
  if (cached) return cached;

  const fallback: ItunesMetadata = {
    artworkUrl: '',
    previewUrl: null,
  };

  try {
    const query = encodeURIComponent(`${title} ${artist}`);
    const url = `https://itunes.apple.com/search?term=${query}&entity=song&limit=10`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });

    if (!res.ok) {
      cache.set(key, fallback);
      return fallback;
    }

    const data = await res.json();
    const results: Array<{ trackName?: string; artworkUrl100?: string; previewUrl?: string }> =
      Array.isArray(data?.results) ? data.results : [];

    const norm = (s: string) =>
      s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

    const target = norm(title);
    const item =
      results.find((r) => r.artworkUrl100 && norm(r.trackName || '') === target) ||
      results.find((r) => r.artworkUrl100 && norm(r.trackName || '').includes(target)) ||
      results.find((r) => r.artworkUrl100);

    if (!item?.artworkUrl100) {
      cache.set(key, fallback);
      return fallback;
    }

    const result: ItunesMetadata = {
      artworkUrl: String(item.artworkUrl100).replace('100x100bb', '600x600bb'),
      previewUrl: item.previewUrl ? String(item.previewUrl) : null,
    };

    cache.set(key, result);
    return result;
  } catch {
    cache.set(key, fallback);
    return fallback;
  }
}
