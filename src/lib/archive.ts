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
