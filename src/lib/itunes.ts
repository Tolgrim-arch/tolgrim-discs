export interface ItunesMetadata {
  artworkUrl: string;
  previewUrl: string | null;
}

interface ItunesResult {
  trackName?: string;
  artistName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
}

interface DeezerResult {
  title?: string;
  preview?: string;
  artist?: { name?: string };
  album?: { cover_big?: string; cover_medium?: string };
}

const cache = new Map<string, ItunesMetadata>();

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const isAltVersion = (name?: string) =>
  /\b(acoustic|remix|refix|live|en vivo|vivo|karaoke|lullaby|tribute|instrumental|cypher|edit|portugues|version 2023)\b/i.test(
    norm(name || '')
  );

async function fetchDeezerFallback(
  title: string,
  artist: string,
  trackTarget: string,
  artistMatches: (name?: string) => boolean
): Promise<ItunesMetadata | null> {
  const queries = [
    `artist:"${artist}" track:"${title}"`,
    `${title} ${artist}`,
  ];

  for (const q of queries) {
    try {
      const res = await fetch(
        `https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=10`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (!res.ok) continue;
      const data = await res.json();
      const list: DeezerResult[] = Array.isArray(data?.data) ? data.data : [];

      const match =
        list.find(
          (d) =>
            d.preview &&
            artistMatches(d.artist?.name) &&
            norm(d.title || '') === trackTarget &&
            !isAltVersion(d.title)
        ) ||
        list.find(
          (d) =>
            d.preview &&
            artistMatches(d.artist?.name) &&
            norm(d.title || '').includes(trackTarget) &&
            !isAltVersion(d.title)
        ) ||
        list.find(
          (d) =>
            d.preview &&
            artistMatches(d.artist?.name) &&
            norm(d.title || '').includes(trackTarget)
        );

      if (match) {
        return {
          artworkUrl: match.album?.cover_big || match.album?.cover_medium || '',
          previewUrl: match.preview || null,
        };
      }
    } catch {
      // Try next query
    }
  }
  return null;
}

/**
 * Fetches album artwork and 30s audio preview from iTunes Search API,
 * enforcing strict artist + original-studio-title matching with Deezer API fallback.
 */
export async function fetchItunesTrack(title: string, artist: string): Promise<ItunesMetadata> {
  const key = `${artist}::${title}`.toLowerCase();
  const cached = cache.get(key);
  if (cached) return cached;

  const fallback: ItunesMetadata = {
    artworkUrl: '',
    previewUrl: null,
  };

  const trackTarget = norm(title);
  const artistTarget = norm(artist);
  const artistExact = (name?: string) => norm(name || '') === artistTarget;
  const artistMatches = (name?: string) => {
    const a = norm(name || '');
    return Boolean(a) && (a === artistTarget || a.includes(artistTarget));
  };

  let results: ItunesResult[] = [];
  try {
    const query = encodeURIComponent(`${title} ${artist}`);
    const url = `https://itunes.apple.com/search?term=${query}&entity=song&limit=25`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const data = await res.json();
      results = Array.isArray(data?.results) ? data.results : [];
    }
  } catch {
    results = [];
  }

  const strictItunes =
    results.find(
      (r) =>
        r.artworkUrl100 &&
        r.previewUrl &&
        artistExact(r.artistName) &&
        norm(r.trackName || '') === trackTarget &&
        !isAltVersion(r.trackName)
    ) ||
    results.find(
      (r) =>
        r.artworkUrl100 &&
        r.previewUrl &&
        artistExact(r.artistName) &&
        norm(r.trackName || '').includes(trackTarget) &&
        !isAltVersion(r.trackName)
    ) ||
    results.find(
      (r) =>
        r.artworkUrl100 &&
        r.previewUrl &&
        artistMatches(r.artistName) &&
        norm(r.trackName || '') === trackTarget &&
        !isAltVersion(r.trackName)
    ) ||
    results.find(
      (r) =>
        r.artworkUrl100 &&
        r.previewUrl &&
        artistMatches(r.artistName) &&
        norm(r.trackName || '').includes(trackTarget) &&
        !isAltVersion(r.trackName)
    );

  if (strictItunes?.artworkUrl100) {
    const result: ItunesMetadata = {
      artworkUrl: String(strictItunes.artworkUrl100).replace('100x100bb', '600x600bb'),
      previewUrl: strictItunes.previewUrl ? String(strictItunes.previewUrl) : null,
    };
    cache.set(key, result);
    return result;
  }

  const deezer = await fetchDeezerFallback(title, artist, trackTarget, artistMatches);
  if (deezer) {
    cache.set(key, deezer);
    return deezer;
  }

  const softItunes =
    results.find((r) => r.artworkUrl100 && artistMatches(r.artistName) && norm(r.trackName || '').includes(trackTarget)) ||
    results.find((r) => r.artworkUrl100 && artistMatches(r.artistName)) ||
    results.find((r) => r.artworkUrl100);

  if (!softItunes?.artworkUrl100) {
    cache.set(key, fallback);
    return fallback;
  }

  const result: ItunesMetadata = {
    artworkUrl: String(softItunes.artworkUrl100).replace('100x100bb', '600x600bb'),
    previewUrl: softItunes.previewUrl ? String(softItunes.previewUrl) : null,
  };
  cache.set(key, result);
  return result;
}
