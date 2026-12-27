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
  /** The part to keep in view when the hero crops the clip, as 'left% top%'. Default is the center. */
  focus?: string;
  /** Featured videos appear in the hero strip (first five). */
  featured?: boolean;
  /** Optional short, silent, small clip for hover and the hero strip. Recommended when the full video is over 10 MB. */
  previewUrl?: string;
  /** The video has no sound. The player hides its volume controls. */
  silent?: boolean;
  /** Shows a visible "Placeholder" tag. Delete this line once the entry is your own work. */
  placeholder?: boolean;
}

/** Videos in this category get their own block under the reels: landscape on the left, vertical on the right. */
export const CINEMATIC = 'Cinematic';

export const portfolio: Project[] = [
  {
    id: 'vizhinjam-port',
    title: 'Vizhinjam Port',
    category: 'Explainers',
    description: 'An explainer on India’s new port. Headline callouts, animated shipping routes and fast cutaways keep a fact-heavy story moving.',
    videoUrl: '/videos/vizhinjam-port.mp4',
    previewUrl: '/videos/vizhinjam-port-preview.mp4',
    thumbnailUrl: '/posters/vizhinjam-port.webp',
    aspectRatio: '9:16',
    focus: '50% 30%',
    featured: true,
  },
  {
    id: 'ai-fellowship',
    title: 'AI Fellowship in London',
    category: 'Explainers',
    description: 'Animated type in red, black and white breaks down the tracks, the stipend and the deadline. Made for @absndexcuses.',
    videoUrl: '/videos/ai-fellowship.mp4',
    previewUrl: '/videos/ai-fellowship-preview.mp4',
    thumbnailUrl: '/posters/ai-fellowship.webp',
    aspectRatio: '9:16',
    focus: '50% 6%',
    featured: true,
  },
  {
    id: 'paytm-silver',
    title: 'Paytm Silver',
    category: 'Brand',
    description: 'A promo reel for saving in silver, with brand-blue captions, app screens and a product end card.',
    videoUrl: '/videos/paytm-silver.mp4',
    previewUrl: '/videos/paytm-silver-preview.mp4',
    thumbnailUrl: '/posters/paytm-silver.webp',
    aspectRatio: '9:16',
    focus: '50% 28%',
    featured: true,
  },
  {
    id: 'six-ways-crorepati',
    title: '6 Ways to Become a Crorepati',
    category: 'Finance',
    description: 'A countdown with a scoreboard that stays on screen and fills in, one answer at a time.',
    videoUrl: '/videos/six-ways-crorepati.mp4',
    previewUrl: '/videos/six-ways-crorepati-preview.mp4',
    thumbnailUrl: '/posters/six-ways-crorepati.webp',
    aspectRatio: '9:16',
    focus: '50% 10%',
    featured: true,
  },
  {
    id: 'salary-calculations',
    title: '4 Money Calculations Before Your Salary',
    category: 'Finance',
    description: 'Four budgeting rules, each worked out live on an animated chart. Made for @absndexcuses.',
    videoUrl: '/videos/salary-calculations.mp4',
    previewUrl: '/videos/salary-calculations-preview.mp4',
    thumbnailUrl: '/posters/salary-calculations.webp',
    aspectRatio: '9:16',
    focus: '50% 8%',
    featured: true,
  },
  {
    id: 'kodaikanal',
    title: 'Kodaikanal',
    category: CINEMATIC,
    description: 'Waterfalls, a forest in the mist and clouds rolling over the cliffs, with a stop for pastry on the way.',
    videoUrl: '/videos/kodaikanal.mp4',
    previewUrl: '/videos/kodaikanal-preview.mp4',
    thumbnailUrl: '/posters/kodaikanal.webp',
    aspectRatio: '16:9',
    silent: true,
  },
  {
    id: 'munnar',
    title: 'Munnar',
    category: CINEMATIC,
    description: 'Tea gardens, a jeep ride and rivers in full flow, filmed under low grey skies.',
    videoUrl: '/videos/munnar.mp4',
    previewUrl: '/videos/munnar-preview.mp4',
    thumbnailUrl: '/posters/munnar.webp',
    aspectRatio: '16:9',
    silent: true,
  },
  {
    id: 'morjim',
    title: 'Morjim Culture',
    category: CINEMATIC,
    description: 'Golden hour at a beach café. Slow frames, silhouettes and the sun going down over the water.',
    videoUrl: '/videos/morjim.mp4',
    previewUrl: '/videos/morjim-preview.mp4',
    thumbnailUrl: '/posters/morjim.webp',
    aspectRatio: '16:9',
    silent: true,
  },
  {
    id: 'aquarium',
    title: 'Aquarium',
    category: CINEMATIC,
    description: 'Koi, turtles, a blue crayfish and clownfish, cut around color and movement.',
    videoUrl: '/videos/aquarium.mp4',
    previewUrl: '/videos/aquarium-preview.mp4',
    thumbnailUrl: '/posters/aquarium.webp',
    aspectRatio: '16:9',
    silent: true,
  },
  {
    id: 'vintage',
    title: 'Vintage Portraits',
    category: CINEMATIC,
    description: 'Close-up portraits in warm black and white, with one side of each face left in shadow or out of frame.',
    videoUrl: '/videos/vintage.mp4',
    previewUrl: '/videos/vintage-preview.mp4',
    thumbnailUrl: '/posters/vintage.webp',
    aspectRatio: '9:16',
    silent: true,
  },
];

/**
 * Reels that live on Instagram. Listed as links under the videos.
 * `views` is typed by hand and does not update itself. Leave it '' to hide it.
 * Order: highest views first. Numbers from Srinithi, December 2026.
 */
export const instagramReels = [
  { title: 'The hidden trap in insurance renewals', cover: '/posters/ig-insurance.jpg', views: '9.9M', account: '@absndexcuses', url: 'https://www.instagram.com/reel/DeKFqVnuxRZ/' },
  { title: 'Free AI tools you need to know', cover: '/posters/ig-ai-tools.webp', views: '3.9M', account: '@absndexcuses', url: 'https://www.instagram.com/reel/Dd6GdC6OXG_/' },
  { title: 'Productivity tools and tricks', cover: '/posters/ig-productivity.webp', views: '3.4M', account: '@absndexcuses', url: 'https://www.instagram.com/reel/DakulirOepq/' },
  { title: 'Study resources for exams', cover: '/posters/ig-exam-resources.webp', views: '2.6M', account: '@absndexcuses', url: 'https://www.instagram.com/reel/DbnE5mUO32_/' },
  { title: 'Save ₹30,000 when you buy a bike', cover: '/posters/ig-bike-savings.jpg', views: '1.8M', account: '@absndexcuses', url: 'https://www.instagram.com/reel/DZWvBGcuBf4/' },
  { title: 'The biggest financial mistake in your 20s and 30s', cover: '/posters/ig-financial-mistake.jpg', views: '1M', account: '@absndexcuses', url: 'https://www.instagram.com/reel/DZ49PTnRG6l/' },
];

export const ratioOf = (aspect: AspectRatio): number => {
  const [w, h] = aspect.split(':').map(Number);
  return w / h;
};

/** Category names in the order they first appear. */
export const categories = [...new Set(portfolio.map((p) => p.category))];
