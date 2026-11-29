/**
 * -----------------------------------------------------------------------------
 * JAMES — THE URBAN CUT
 * Central configuration. Everything a human needs to edit lives in this file.
 * -----------------------------------------------------------------------------
 * NOTE FOR LAUNCH:
 * 1. Replace FACEBOOK_USERNAME (and INSTAGRAM_USERNAME if used) with real handles.
 * 2. Replace the placeholder photography in /public/images with the barber's own
 *    work. Keep the same filenames and aspect ratios, or update the entries below.
 * 3. Confirm service names, descriptions, prices and working hours with the client.
 *    Prices are intentionally left as "On request" until confirmed.
 * 4. Update the site URL in index.html (canonical + Open Graph) after deployment.
 * -----------------------------------------------------------------------------
 */

export const site = {
  monogram: 'JU',
  firstName: 'James',
  fullName: 'James',
  role: 'Barber',
  shop: 'The Urban Cut',
  city: 'Ligao City',
  province: 'Albay',
  country: 'Philippines',
  address: 'The Urban Cut, Ligao City, Albay',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Urban+Cut+Ligao+City+Albay',
  tagline: 'Precision in every detail. Confidence in every cut.',

  // Temporary handles supplied in the brief. Replace before launch.
  messengerUrl: 'https://m.me/61558076625936',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61558076625936',
  instagramUrl: null, // e.g. 'https://www.instagram.com/INSTAGRAM_USERNAME'
  email: null,
};

export const navLinks = [
  { label: 'About', target: 'about' },
  { label: 'Works', target: 'works' },
  { label: 'Services', target: 'services' },
  { label: 'Contact', target: 'contact' },
];

export const sections = [
  { id: 'hero', index: '01', label: 'Barbering' },
  { id: 'works', index: '02', label: 'Selected Works' },
  { id: 'craft', index: '03', label: 'The Craft' },
  { id: 'about', index: '04', label: 'About' },
  { id: 'contact', index: '05', label: 'Contact' },
];

export const hero = {
  word: 'BARBERING',
  eyebrow: 'Barber — The Urban Cut, Ligao City',
  titleTop: 'THE ART OF',
  titleBottom: 'BARBERING.',
  intro: 'Precision in every detail. Confidence in every cut.',
  availability: 'Now taking bookings at The Urban Cut',
  image: {
    desktop: '/images/hero-james-cutout.webp',
    mobile: '/images/hero-james-cutout.webp',
    alt: 'James cutting a client’s hair with clippers and a comb.',
    width: 1536,
    height: 1024,
  },
  marquee: [
    'The Urban Cut',
    'Ligao City — Albay',
    'Precision in every detail',
    'Book through Messenger',
  ],
};

export const works = [
  {
    id: '01',
    title: 'Burst Fade',
    category: 'Fade',
    image: '/images/work-01-burst-fade.webp',
    cropZoom: 1.45,
    cropTop: '52%',
    width: 1536,
    height: 2048,
    size: 'lg',
    alt: 'Finished burst fade blended high around the crown with a crisp edge-up.',
  },
  {
    id: '02',
    title: 'Mid Fade',
    category: 'Fade',
    image: '/images/work-02-mid-fade.webp',
    cropZoom: 1.45,
    cropTop: '52%',
    width: 1536,
    height: 2048,
    size: 'md',
    alt: 'Mid fade finished with a balanced drop and a clean temple line.',
  },
  {
    id: '03',
    title: 'Modern Mullet',
    category: 'Mullets',
    image: '/images/work-03-modern-mullet.webp',
    cropZoom: 1.45,
    cropTop: '52%',
    width: 1536,
    height: 2048,
    size: 'lg',
    alt: 'Modern mullet with textured top, tight sides and a defined back length.',
  },
  {
    id: '04',
    title: 'Shadow Taper Mullet',
    category: 'Mullets',
    image: '/images/work-04-shadow-taper-mullet.webp',
    cropZoom: 1.45,
    cropTop: '52%',
    width: 1536,
    height: 2048,
    size: 'md',
    alt: 'Shadow taper mullet with a skin-blended taper and layered back.',
  },
  {
    id: '05',
    title: 'Stitch Braids',
    category: 'Braids',
    image: '/images/work-05-stitch-braids.webp',
    cropZoom: 1.45,
    cropTop: '52%',
    width: 1536,
    height: 2048,
    size: 'lg',
    alt: 'Clean stitch braids laid in neat rows with a sharp hairline finish.',
  },
];

export const craft = {
  eyebrow: 'The instruments',
  titleTop: 'THE CRAFT',
  titleBottom: 'BEHIND THE CUT.',
  intro:
    'Good barbering is quiet. It is the weight of the clipper, the tension of the blade, the half-second before a line is closed. These are the tools I trust to get it right.',
  note: 'Every tool is kept clean, balanced and ready. The rest is conversation, observation and repetition.',
  tools: [
    {
      index: '01',
      name: 'Barber Scissors',
      detail: 'Chrome, hand-tuned tension',
      description: 'For point-cutting, weight removal and the softness a clipper cannot give.',
    },
    {
      index: '02',
      name: 'Electric Clippers',
      detail: 'Matte black, precision guard',
      description: 'The foundation of a fade — consistent, close, and controlled from the first pass.',
    },
    {
      index: '03',
      name: 'Straight Razor',
      detail: 'Polished steel, folding handle',
      description: 'Clean outlines, neck detailing and a beard line that holds its shape.',
    },
    {
      index: '04',
      name: 'Barber Comb',
      detail: 'Fine tooth, matte finish',
      description: 'The quiet workhorse: sectioning, lifting, checking balance and finishing.',
    },
  ],
  detailImage: {
    src: '/images/detail-scissors.webp',
    alt: 'A barber’s hand guiding chrome scissors through wet hair.',
    width: 1200,
    height: 1200,
  },
};

export const about = {
  eyebrow: 'Behind the chair',
  titleTop: 'BEHIND',
  titleBottom: 'EVERY CUT.',
  image: {
    src: '/images/about-portrait.webp',
    alt: 'Portrait of a barber concentrating on a client’s haircut in a dark studio.',
    width: 547,
    height: 503,
  },
  paragraphs: [
    'I’m James, a barber at The Urban Cut in Ligao City. Barbering, for me, is a study in restraint — knowing what to take away, what to leave, and when a cut is finished.',
    'I work close. A proper consultation, an honest shape for your face and hair, and a finish you can recreate at home. Clean lines, balanced weight, no noise.',
    'Whether it’s a skin fade, a taper or a classic cut, the goal is the same: you leave sharper than you came in.',
  ],
  pullQuote: 'A haircut should look considered — not overworked.',
  facts: [
    { label: 'The chair', value: 'The Urban Cut' },
    { label: 'The city', value: 'Ligao City, Albay' },
    { label: 'The focus', value: 'Fades, texture, classic cuts' },
  ],
  signature: 'James',
};

export const services = [
  {
    index: '01',
    name: 'Signature Haircut',
    description: 'Consultation, tailored cut and finish — shape, weight and movement considered as one.',
    price: 'On request',
  },
  {
    index: '02',
    name: 'Skin Fade',
    description: 'A clean, close fade blended by hand, with a detailed outline and neck finish.',
    price: 'On request',
  },
  {
    index: '03',
    name: 'Taper Fade',
    description: 'A softer, versatile fade through the sides and nape that grows out with intention.',
    price: 'On request',
  },
  {
    index: '04',
    name: 'Hair Styling',
    description: 'A professional finish and a simple routine you can repeat at home.',
    price: 'On request',
  },
  {
    index: '05',
    name: 'Beard Grooming',
    description: 'Shape, line and length refined with clipper, razor and comb.',
    price: 'On request',
  },
];

export const servicesNote =
  'Every service begins with a consultation. Rates and availability are confirmed on inquiry — no two heads are the same.';

export const contact = {
  eyebrow: 'The next chair',
  titleTop: 'YOUR NEXT CUT',
  titleBottom: 'STARTS HERE.',
  intro: 'Tell me what you’re after. We’ll find the shape that works.',
  availability: 'By appointment — message to confirm',
  hoursLabel: 'Working hours',
  hoursNote: 'Message for current availability and confirmed hours.',
  closing: 'Walk in sharper.',
  backToTop: 'Back to top',
  socialLabel: 'Follow the work',
  locationLabel: 'The studio',
  messengerLabel: 'Message on Messenger',
  messengerShort: 'Book a Cut',
};

export const socials = [
  { label: 'Facebook', href: site.facebookUrl, icon: 'facebook' },
  ...(site.instagramUrl
    ? [{ label: 'Instagram', href: site.instagramUrl, icon: 'instagram' }]
    : []),
  { label: 'Messenger', href: site.messengerUrl, icon: 'messenger' },
];
