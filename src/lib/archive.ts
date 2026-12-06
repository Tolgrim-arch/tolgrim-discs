import tracksData from '../data/tracks.json';
import artistsData from '../data/artists.json';
import partsData from '../data/parts.json';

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
  standName: string;
  standUser: string;
  partSlug: string;
  partName: string;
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

export interface JojoPart {
  slug: string;
  number: string;
  title: string;
  years: string;
  setting: string;
  vibe: string;
  summary: string;
  accentColor: string;
}

export const tracks: Track[] = tracksData as Track[];
export const artists: Artist[] = artistsData as Artist[];
export const parts: JojoPart[] = partsData as JojoPart[];

export function getTrackBySlug(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}

export function getArtistBySlug(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}

export function getPartBySlug(slug: string): JojoPart | undefined {
  return parts.find((p) => p.slug === slug);
}

export function getTracksByArtist(artistSlug: string): Track[] {
  return tracks.filter((t) => t.artistSlug === artistSlug);
}

export function getTracksByPart(partSlug: string): Track[] {
  return tracks.filter((t) => t.partSlug === partSlug);
}

export function getRelatedTracks(track: Track, limit = 3): Track[] {
  return tracks
    .filter(
      (t) =>
        t.slug !== track.slug &&
        (t.partSlug === track.partSlug || t.artistSlug === track.artistSlug || t.genre === track.genre)
    )
    .slice(0, limit);
}

export function getUniqueGenres(): string[] {
  return Array.from(new Set(tracks.map((t) => t.genre))).sort();
}
