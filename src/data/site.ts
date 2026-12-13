/**
 * WHO THE SITE IS ABOUT. All names, contact details and copy live here.
 * The page title and search/social metadata are generated from this file too.
 *
 * Anything in [square brackets] is a placeholder. The written copy is a draft:
 * read it as if you were saying it out loud, and change whatever isn't you.
 */

export const site = {
  name: 'Srinithi J',
  role: 'Video editor',
  /** Full live address, e.g. "https://my-portfolio.web.app". Needed for social share previews. */
  url: 'https://srinithi153.github.io',
  seoDescription: 'Srinithi J is a video editor making reels, explainers and brand promos. Watch the work and get in touch.',

  email: 'srinithi152003@gmail.com',
  emailSubject: "Let's work together",

  /** Leave href empty and the site shows the label as unlinked text, never a dead link. */
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/nithifilms/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srinithi-j-5314311b8/' },
  ],
  /** Digits only with country code, e.g. "919876543210". Leave empty to hide WhatsApp. */
  whatsapp: '',
};

export const hero = {
  /** Two lines of two parts. The cut between the parts follows the pointer. Keep both lines a similar length. */
  headline: [
    ['Stories', 'told'],
    ['through', 'motion'],
  ] as [string, string][],
  intro: 'I’m a video editor. I take raw footage and find the story in it, then cut until you can feel it.',
};

export const about = {
  heading: 'I watch everything before I cut anything.',
  intro:
    `Hi, I’m Srinithi. Most of what makes an edit good is already in the footage: a look held half a second too long, a laugh nobody planned. My job is to notice it and build around it.`,
  philosophy:
    'I care about rhythm more than effects. If a transition is the thing you remember, I probably got it wrong. I’d rather you remember the person, the place, or the product.',
  approach:
    'So I start with the sound off and look for the story. Then the sound comes back and the pacing changes completely. Color comes last, once the cut holds up without it.',
  specialties: ['talking-head reels', 'explainers', 'brand promos'],
  photo: {
    src: '/posters/blinds.webp',
    alt: 'Afternoon light through window blinds falling across a dark red wall',
    /** Delete this line once the photo is yours. */
    placeholderNote: 'Placeholder. Your portrait goes here.',
  },
};

export const services = [
  { name: 'Video editing', detail: 'Long or short, from a drive full of clips to a finished film.' },
  { name: 'Reels & shorts', detail: 'Vertical edits that earn the first two seconds and keep the rest.' },
  { name: 'Cinematic edits', detail: 'Slower, moodier pieces where the image gets room to breathe.' },
  { name: 'Story structure', detail: 'Finding the order that makes people care what happens next.' },
  { name: 'Color grading', detail: 'Matched shots first, then a look that suits the story.' },
  { name: 'Sound design', detail: 'Ambience, hits and silence. Half of what you feel is here.' },
  { name: 'Motion graphics', detail: 'Titles, captions and type that move with the cut.' },
];

/** start/end are positions on the timeline, 0 to 100. Steps overlap because the real ones do. */
export const process = [
  { name: 'Understand the vision', detail: 'Who it’s for, how it should feel, and where it will be watched.', start: 0, end: 24 },
  { name: 'Find the story', detail: 'I log all the footage, pull selects and map a structure.', start: 17, end: 46 },
  { name: 'Edit and refine', detail: 'A rough cut for you to react to, then rounds until it lands.', start: 38, end: 78 },
  { name: 'Sound and color', detail: 'Mix, sound design and grade, once the picture is locked.', start: 64, end: 92 },
  { name: 'Deliver', detail: 'Final files in every size and format you need.', start: 88, end: 100 },
];

export const contact = {
  headline: [
    ['Got', 'footage?'],
    ['Let’s', 'cut it.'],
  ] as [string, string][],
  text: 'Tell me what you shot, who it’s for and when you need it. A few lines is plenty.',
};

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : '';
