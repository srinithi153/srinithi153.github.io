/**
 * THE PORTFOLIO. Every video on the site comes from this list.
 *
 * Add a video:     copy a block, give it a new id, change the fields.
 * Reorder:         move blocks up or down. The site follows this order.
 * Remove:          delete the block.
 * Categories:      type any name you like. The filter bar builds itself.
 *
 * videoUrl must be a direct video file (.mp4, H.264 + AAC), either
 *   "/videos/my-film.mp4"                       a file inside public/videos
 *   "https://firebasestorage.googleapis.com/…"  a Firebase Storage download URL
 * Google Drive links do not work here. See README, "Adding your videos".
 */

export type AspectRatio = '9:16' | '16:9' | '1:1' | '4:5' | '2.39:1';

export interface Project {
  /** Unique, lowercase, no spaces. */
  id: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  aspectRatio: AspectRatio;
  /** Featured videos appear in the hero strip (first five). The first featured 16:9 video opens the Work section. */
  featured?: boolean;
  /** Optional short, silent, small clip for hover and the hero strip. Recommended when the full video is over 10 MB. */
  previewUrl?: string;
  /** Shows a visible "Placeholder" tag. Delete this line once the entry is your own work. */
  placeholder?: boolean;
}

export const portfolio: Project[] = [
  {
    id: 'ridges',
    title: 'Ridges',
    category: 'Cinematic Edits',
    description: 'Generated test clip. Swap in your strongest widescreen piece: this slot opens the whole section.',
    videoUrl: '/videos/ridges.mp4',
    thumbnailUrl: '/posters/ridges.webp',
    aspectRatio: '16:9',
    featured: true,
    placeholder: true,
  },
  {
    id: 'night-drive',
    title: 'Night Drive',
    category: 'Reels & Shorts',
    description: 'Generated test clip standing in for a vertical reel.',
    videoUrl: '/videos/nightdrive.mp4',
    thumbnailUrl: '/posters/nightdrive.webp',
    aspectRatio: '9:16',
    featured: true,
    placeholder: true,
  },
  {
    id: 'ink',
    title: 'Ink',
    category: 'Experiments',
    description: 'Generated test clip standing in for a creative experiment.',
    videoUrl: '/videos/smoke.mp4',
    thumbnailUrl: '/posters/smoke.webp',
    aspectRatio: '16:9',
    placeholder: true,
  },
  {
    id: 'horizon',
    title: 'Horizon',
    category: 'Travel & Lifestyle',
    description: 'Generated test clip standing in for a travel reel.',
    videoUrl: '/videos/horizon.mp4',
    thumbnailUrl: '/posters/horizon.webp',
    aspectRatio: '9:16',
    featured: true,
    placeholder: true,
  },
  {
    id: 'totality',
    title: 'Totality',
    category: 'Cinematic Edits',
    description: 'Generated test clip standing in for a square edit.',
    videoUrl: '/videos/eclipse.mp4',
    thumbnailUrl: '/posters/eclipse.webp',
    aspectRatio: '1:1',
    featured: true,
    placeholder: true,
  },
  {
    id: 'front-row',
    title: 'Front Row',
    category: 'Reels & Shorts',
    description: 'Generated test clip standing in for an event or concert reel.',
    videoUrl: '/videos/stage.mp4',
    thumbnailUrl: '/posters/stage.webp',
    aspectRatio: '9:16',
    placeholder: true,
  },
  {
    id: 'after-rain',
    title: 'After Rain',
    category: 'Reels & Shorts',
    description: 'Generated test clip standing in for a vertical reel.',
    videoUrl: '/videos/rain.mp4',
    thumbnailUrl: '/posters/rain.webp',
    aspectRatio: '9:16',
    placeholder: true,
  },
  {
    id: 'four-pm',
    title: 'Four PM',
    category: 'Travel & Lifestyle',
    description: 'Generated test clip standing in for a square lifestyle piece.',
    videoUrl: '/videos/blinds.mp4',
    thumbnailUrl: '/posters/blinds.webp',
    aspectRatio: '1:1',
    featured: true,
    placeholder: true,
  },
  {
    id: 'underpass',
    title: 'Underpass',
    category: 'Brand Films',
    description: 'Generated test clip standing in for a brand or promotional film.',
    videoUrl: '/videos/tunnel.mp4',
    thumbnailUrl: '/posters/tunnel.webp',
    aspectRatio: '16:9',
    placeholder: true,
  },
];

export const ratioOf = (aspect: AspectRatio): number => {
  const [w, h] = aspect.split(':').map(Number);
  return w / h;
};

/** Category names in the order they first appear. */
export const categories = [...new Set(portfolio.map((p) => p.category))];
