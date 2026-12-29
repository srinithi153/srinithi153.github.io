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
  seoDescription: 'Srinithi J is a video editor with 2+ years of experience in reels, explainers and brand promos. Watch the work and get in touch.',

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
  intro: 'I’m a video editor with 2+ years of experience, passionate about transforming raw footage into engaging visual stories.',
};

export const about = {
  heading: 'Making every word and moment count.',
  /** Shown large. */
  intro: 'Hi, I’m Srinithi, a video editor with 2+ years of experience.',
  /** One entry per paragraph. */
  body: [
    'I believe the best moments in an edit are often already there in the footage: a thought-provoking pause, an unexpected laugh, a change in expression, or a sentence that deserves a little more room to breathe. My job is to notice them, find the story they tell, and build around them.',
    'With a master’s degree in Clinical Psychology, I’m naturally drawn to what makes people pay attention, connect, and keep watching. That perspective shapes how I edit. I value rhythm over unnecessary effects and storytelling over flashy transitions. If the edit is what you remember rather than the message itself, something probably needs rethinking.',
    'I start by understanding the content, identifying the strongest moments, and finding a narrative that feels natural. From there, I shape the pacing, refine the cuts, and use sound, music, and visual elements to hold attention without distracting from what’s being said. Colour and finishing touches come last.',
    'Because, to me, good editing isn’t about making every cut noticeable. It’s about making every moment count.',
  ],
  specialties: ['talking-head reels', 'explainers', 'brand promos'],
  photo: {
    src: '/photos/srinithi.webp',
    alt: 'Srinithi J in a field of sunflowers, looking at the camera',
  },
};

export const experience = {
  heading: '2+ years of experience',
  /** Newest first. */
  jobs: [
    {
      company: 'Adersh Koushik, content creator',
      role: 'Primary video editor',
      duration: '8 months, current',
      detail:
        'I edit short-form videos for both of his Instagram accounts, with the focus on storytelling, pacing, retention and what feels native to the platform. For brand collaborations, I adapt each edit to the company’s guidelines and campaign goals.',
      /** Typed by hand. Update the numbers as the accounts grow. */
      accounts: [
        { handle: '@absndexcuses', growth: '200K followers when I joined, 500K+ now', url: 'https://www.instagram.com/absndexcuses/' },
        { handle: '@smartfinancebyadersh', growth: '45K+ followers', url: 'https://www.instagram.com/smartfinancebyadersh/' },
      ],
    },
    {
      company: 'National Prime Exporters',
      role: 'Social media manager, videographer and video editor',
      duration: '1 year 5 months',
      detail:
        'I managed the brand’s social media from idea to post: planning and shooting videos, editing reels and creatives, and publishing them across platforms. The work there was to make the brand easier to notice, keep its audience engaged and give it one consistent presence online.',
      accounts: undefined,
      photo: {
        src: '/photos/shoot-green-screen.webp',
        alt: 'A phone on a ring light stand recording a presenter in front of a green screen',
        caption: 'Behind the scenes at a shoot',
      },
    },
  ],
};

/** Degrees, then certificates. When you finish one, change its status and add the share link as `url`. */
export const certifications: { name: string; status: string; url?: string }[] = [
  { name: 'MSc Clinical Psychology', status: 'Jain (Deemed-to-be University), 2023–2025' },
  { name: 'BSc Psychology', status: 'PSG College of Arts and Science, 2020–2023' },
  {
    name: 'Google UX Design Professional Certificate',
    status: 'Completed July 2026',
    url: 'https://www.credly.com/badges/8d23aaf3-8127-4d27-9fb4-a384df0f65de',
  },
  {
    name: 'Adobe Graphic Designer Professional Certificate',
    status: 'Completed December 2026',
    url: 'https://www.credly.com/badges/ddc36169-0451-45f7-bdc4-94e09f2cb961/public_url',
  },
];

export const brands = {
  heading: '25+ brand collaborations edited',
  note: 'Videos made with these brands for Adersh Koushik’s accounts, edited by me. A selection:',
  groups: [
    { name: 'Payments and banking', names: ['Paytm', 'PhonePe', 'BHIM', 'Axis Bank'] },
    { name: 'Technology and infrastructure', names: ['ChatGPT', 'Adani Vizhinjam Port', 'Regain'] },
    { name: 'Insurance and investing', names: ['Star Health Insurance', 'ACKO', 'Ditto Insurance', 'Wint Wealth'] },
    { name: 'Personal care and home', names: ['The Man Company', 'Bare Anatomy', 'Emma Mattress'] },
    { name: 'Education', names: ['Vishlesan i-Hub, IIT Patna', 'Vels University'] },
  ],
};

/** Logo files live in public/logos, with credits in CREDITS.txt. They belong to their owners and are shown only to name the software. */
export const tools = [
  { name: 'Adobe Premiere Pro', logo: '/logos/premiere-pro.svg' },
  { name: 'Adobe After Effects', logo: '/logos/after-effects.svg' },
  { name: 'DaVinci Resolve', logo: '/logos/davinci-resolve.webp' },
  { name: 'CapCut', logo: '/logos/capcut.svg' },
  { name: 'Adobe Photoshop', logo: '/logos/photoshop.svg' },
  { name: 'Adobe Express', logo: '/logos/adobe-express.webp' },
  { name: 'Canva', logo: '/logos/canva.svg' },
  { name: 'Figma', logo: '/logos/figma.svg' },
];

/** The testimonials themselves are in testimonials.ts. */
export const feedback = {
  heading: 'Worked with me?',
  headingWithTestimonials: 'What clients say',
  text: 'Tell me what went well and what I could do better. With your permission, I’ll share your words here.',
  emailSubject: 'Feedback on your editing',
  emailBody: 'Your name and role:\n\nThe project we worked on:\n\nWhat went well:\n\nWhat could be better:\n\nMay I show this on my website? (yes / no):\n',
};

export const services = [
  { name: 'Video editing', detail: 'Long or short, from a drive full of clips to a finished film.' },
  { name: 'Reels & shorts', detail: 'Vertical edits that earn the first two seconds and keep the rest.' },
  { name: 'Cinematic edits', detail: 'Slower, moodier pieces where the image gets room to breathe.' },
  { name: 'Story structure', detail: 'Finding the order that makes people care what happens next.' },
  { name: 'Color grading', detail: 'Matched shots first, then a look that suits the story.' },
  { name: 'Sound design', detail: 'Ambience, hits and silence. Half of what you feel is here.' },
  { name: 'Motion graphics', detail: 'Titles, captions and type that move with the cut.' },
  { name: 'Graphic design', detail: 'Social posts, thumbnails, posters and ads, plus UI/UX screens for apps and websites.' },
  { name: 'Social media management', detail: 'Your accounts handled from idea to post: planning, shooting, editing and publishing.' },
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
export const feedbackMailto = `mailto:${site.email}?subject=${encodeURIComponent(feedback.emailSubject)}&body=${encodeURIComponent(feedback.emailBody.replace(/\n/g, '\r\n'))}`;
