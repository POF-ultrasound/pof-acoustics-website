// Site-wide settings. Edit text here; no layout code needs to change.
export const site = {
  title: 'POF Acoustics',
  tagline: 'Ultrasound & acoustics research in the Physics of Fluids group, University of Twente',
  // Homepage heading and intro. DRAFT: to be checked by the team.
  mission: 'Microbubble dynamics, acoustic cavitation and contrast\u2011enhanced ultrasound imaging',
  intro:
    'We are the ultrasound and acoustics team of the Physics of Fluids group. We study the physics of ultrasound contrast agents, from single-bubble dynamics and shell rheology to the microfluidic production of monodisperse microbubbles, and apply it to contrast-enhanced and super-resolution ultrasound imaging and to ultrasound-mediated therapy. Our methods combine ultra-high-speed optical imaging, acoustic characterisation, numerical simulation and deep learning.',
  // Look: palette = '' (ink) | 'petrol' | 'indigo' | 'graphite'  (see theme.css)
  //       background = 'none' | 'wavefronts' | 'planewave' | 'field' | 'trace'
  palette: 'petrol',
  background: 'field',
  email: 'g.p.r.lajoinie@utwente.nl',
  address: [
    'Physics of Fluids group',
    'University of Twente',
    'P.O. Box 217',
    '7500 AE Enschede',
    'The Netherlands',
  ],
  mapUrl: 'https://www.openstreetmap.org/search?query=Meander%20University%20of%20Twente%20Enschede',
  links: {
    pof: 'https://pof.tnw.utwente.nl',
    ut: 'https://www.utwente.nl',
    github: 'https://github.com/POF-ultrasound',
    repo: 'https://github.com/POF-ultrasound/pof-acoustics-website',
  },
  // Order = priority. Code & Data and Expertise come first on purpose.
  nav: [
    { label: 'Code & Data', href: '/software/' },
    { label: 'Expertise', href: '/expertise/' },
    { label: 'Research', href: '/research/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Theses', href: '/theses/' },
    { label: 'People', href: '/people/' },
    { label: 'News', href: '/news/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
};
