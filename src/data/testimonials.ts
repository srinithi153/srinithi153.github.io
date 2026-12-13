import type { Project } from './portfolio';

export interface Testimonial {
  name: string;
  company: string;
  /** What you did for them. Facts only. */
  context: string;
  /** Their exact words, one paragraph per line. Put *asterisks* around the parts to highlight. */
  quote?: string[];
  /** A video of them speaking. It opens in the same player as the portfolio. */
  video?: { cover: string; length: string; project: Project };
}

/** Real clients only, with their permission. Leave the list empty and the section just asks for feedback. */
export const testimonials: Testimonial[] = [
  {
    name: 'Gowshiga',
    company: 'National Prime Exporters',
    context: 'I managed the company’s social media for 1 year 5 months, from shooting and editing to publishing.',
    quote: [
      'One thing I particularly appreciate about working with her was her *creativity, commitment and ability to deliver work on time*.',
      'She was always open to feedback, willing to make improvements, and quick to adapt and also improvise whenever and whatever is needed. She understood the brand’s requirement and consistently put effort into creating *content that aligned with our brand’s vision* too.',
      'It was a great experience working with her and I’d *happily recommend her to anyone looking for a reliable and creative video editor and social media manager*.',
    ],
    video: {
      cover: '/posters/testimonial-gowshiga-cover.webp',
      length: '0:57',
      project: {
        id: 'testimonial-gowshiga',
        title: 'Gowshiga',
        category: 'National Prime Exporters',
        description: 'Client testimonial. I managed the company’s social media for 1 year 5 months, from shooting and editing to publishing.',
        videoUrl: '/videos/testimonial-gowshiga.mp4',
        thumbnailUrl: '/posters/testimonial-gowshiga.webp',
        aspectRatio: '9:16',
      },
    },
  },
];
