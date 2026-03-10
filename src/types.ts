export interface GalleryPhoto {
  url: string;
  caption: string | null;
}

export interface GalleryAlbum {
  id: number;
  title: string;
  category: 'Rodiny' | 'Udalosti' | 'Dokumenty' | 'Výlety';
  coverPhoto: string;
  photos: GalleryPhoto[];
}

export interface Priest {
  name: string;
  note: string | null;
  yearFrom: number | null;
  yearTo: number | null;
  role: 'farár' | 'kaplán' | 'administrátor';
  slug: string | null;
}
