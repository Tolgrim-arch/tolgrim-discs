import tracksData from '../data/tracks.json';
import artistsData from '../data/artists.json';
import decadesData from '../data/decades.json';

export interface Track {
  slug: string;
  catalogNo: string;
  title: string;
  artistSlug: string;
  artistName: string;
  album: string;
  year: number;
  decade: string;
  genre: string;
  duration: string;
  characterBio: string;
  mangaCorrelation: string;
  featured: boolean;
  palette: [string, string];
}

export interface Artist {
  slug: string;
  name: string;
  origin: string;
  era: string;
  genre: string;
  spotlight: boolean;
  bio: string;
}

export interface Decade {
  slug: string;
  label: string;
  years: string;
  vibe: string;
  summary: string;
}

export const tracks: Track[] = tracksData as Track[];
export const artists: Artist[] = artistsData as Artist[];
export const decades: Decade[] = decadesData as Decade[];

export function getTrackBySlug(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}

export function getArtistBySlug(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}

export function getDecadeBySlug(slug: string): Decade | undefined {
  return decades.find((d) => d.slug === slug);
}

export function getTracksByArtist(artistSlug: string): Track[] {
  return tracks.filter((t) => t.artistSlug === artistSlug);
}

export function getTracksByDecade(decadeSlug: string): Track[] {
  return tracks.filter((t) => t.decade === decadeSlug);
}

export function getRelatedTracks(track: Track, limit = 3): Track[] {
  return tracks
    .filter(
      (t) =>
        t.slug !== track.slug &&
        (t.decade === track.decade || t.artistSlug === track.artistSlug || t.genre === track.genre)
    )
    .slice(0, limit);
}

export function getUniqueGenres(): string[] {
  return Array.from(new Set(tracks.map((t) => t.genre))).sort();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export interface GenreInfo {
  slug: string;
  name: string;
  count: number;
}

export function getGenres(): GenreInfo[] {
  return getUniqueGenres().map((name) => ({
    slug: slugify(name),
    name,
    count: tracks.filter((t) => t.genre === name).length,
  }));
}

export function getTracksByGenreSlug(genreSlug: string): Track[] {
  return tracks.filter((t) => slugify(t.genre) === genreSlug);
}

export interface CountryInfo {
  slug: string;
  name: string;
  artistsCount: number;
  tracksCount: number;
}

export function extractCountry(origin: string): string {
  if (origin.includes('Reino Unido')) return 'Reino Unido';
  if (origin.includes('EE. UU.')) return 'Estados Unidos';
  if (origin.includes('Australia')) return 'Australia';
  if (origin.includes('Canadá')) return 'Canadá';
  if (origin.includes('Suecia')) return 'Suecia';
  if (origin.includes('Japón')) return 'Japón';
  return origin;
}

export function getCountries(): CountryInfo[] {
  const names = Array.from(new Set(artists.map((a) => extractCountry(a.origin)))).sort();
  return names.map((name) => {
    const countryArtists = artists.filter((a) => extractCountry(a.origin) === name);
    const artistSlugs = new Set(countryArtists.map((a) => a.slug));
    const countryTracks = tracks.filter((t) => artistSlugs.has(t.artistSlug));
    return {
      slug: slugify(name),
      name,
      artistsCount: countryArtists.length,
      tracksCount: countryTracks.length,
    };
  });
}

export function getArtistsByCountrySlug(countrySlug: string): Artist[] {
  return artists.filter((a) => slugify(extractCountry(a.origin)) === countrySlug);
}

export function getTracksByCountrySlug(countrySlug: string): Track[] {
  const artistSlugs = new Set(getArtistsByCountrySlug(countrySlug).map((a) => a.slug));
  return tracks.filter((t) => artistSlugs.has(t.artistSlug));
}
