export type Topic = {
  slug: string;
  title: string;
  category: string;
  symbol: string;
  accent: string;
  summary: string;
  introduction: string;
  scene: string;
  facts: string[];
  sections: { title: string; body: string }[];
  sources: { label: string; url: string }[];
};

export const topics: Topic[] = [
  {
    slug: 'solar-system', title: 'Solar System', category: 'PLANETARY SYSTEMS', symbol: '☼', accent: '#ffd875', summary: 'Eight planets orbit one star.',
    introduction: 'Our solar system formed about 4.6 billion years ago from a cloud of gas and dust. The Sun and everything bound to it by gravity—including eight planets, dwarf planets, moons, asteroids, and comets—make up this changing system.',
    scene: 'The Sun and all eight planets are shown together. Their sizes, spacing, and orbital speeds are stylized so the whole system fits on screen.',
    facts: ['The planets in order are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.', 'Jupiter and Saturn are gas giants; Uranus and Neptune are ice giants.', 'Venus rotates so slowly that one Venus day is longer than its year.', 'Olympus Mons on Mars is the largest known volcano in the Solar System.', 'Saturn’s average density is lower than water’s, though there is no ocean large enough for it to float in.'],
    sections: [
      { title: 'Two kinds of giant worlds', body: 'Jupiter and Saturn are mostly hydrogen and helium. Uranus and Neptune contain larger proportions of water, ammonia, and methane-rich materials, so astronomers call them ice giants.' },
      { title: 'A system still in motion', body: 'Planets, dwarf planets, moons, asteroids, and comets follow their own paths around the Sun. Gravity shapes these orbits, and the system continues to evolve.' },
    ],
    sources: [{ label: 'NASA · Solar System facts', url: 'https://science.nasa.gov/solar-system/solar-system-facts/' }, { label: 'NASA · The planets', url: 'https://science.nasa.gov/solar-system/planets/' }],
  },
  {
    slug: 'black-hole', title: 'Black Holes', category: 'EXTREME GRAVITY', symbol: '◉', accent: '#d4a3ff', summary: 'Where spacetime bends deeply.',
    introduction: 'A black hole is a region of spacetime whose gravity is so strong that anything crossing its event horizon cannot escape. Black holes can form through stellar collapse, and supermassive ones inhabit the centers of many galaxies.',
    scene: 'The bright, flattened disk represents hot material orbiting outside the dark event horizon. The disk can shine; the black hole itself emits no light.',
    facts: ['The event horizon marks the boundary beyond which escape is impossible; it is not a solid surface.', 'Hot gas in an accretion disk can glow brightly before it crosses the event horizon.', 'A black hole’s gravity bends light, distorting views of its surroundings.', 'Sagittarius A* is the supermassive black hole at the center of the Milky Way.', 'Hawking radiation is a theoretical quantum effect and has not been detected from an astrophysical black hole.'],
    sections: [
      { title: 'How we find the invisible', body: 'Astronomers study how stars, gas, and light move near a suspected black hole. Those effects reveal an object that cannot be seen directly.' },
      { title: 'The event horizon', body: 'The event horizon is a boundary in spacetime, not a material shell. Once matter or light passes inward, no route back out is available.' },
    ],
    sources: [{ label: 'NASA · Anatomy of a black hole', url: 'https://science.nasa.gov/universe/black-holes/anatomy/' }],
  },
  {
    slug: 'supernova', title: 'Supernovae', category: 'STELLAR EVOLUTION', symbol: '✦', accent: '#ff9e71', summary: 'A star’s life-changing finale.',
    introduction: 'A supernova is a stellar explosion, but there is more than one route to one. A massive star can collapse when its core can no longer support itself; a white dwarf can also explode after gaining matter from a companion or merging with another white dwarf.',
    scene: 'The expanding rings are a visual shorthand for an explosion and its outward-moving shock. Real supernovae evolve over days, months, and years, not seconds.',
    facts: ['Core-collapse supernovae come from massive stars; Type Ia supernovae involve white dwarfs.', 'Supernovae forge and distribute many elements. Some of the heaviest elements also form in neutron-star mergers.', 'The Crab Nebula is the expanding remnant of a supernova recorded by observers in 1054.', 'Type Ia supernovae can help measure cosmic distances after their brightness is calibrated.', 'A supernova remnant can remain visible long after the brief explosion has faded.'],
    sections: [
      { title: 'More than one way to explode', body: 'When a massive star’s core collapses, it can launch a supernova and leave a neutron star or black hole. A white dwarf in a close binary can also explode after gaining matter or merging with another white dwarf.' },
      { title: 'Stellar material returns to space', body: 'The expanding debris carries elements forged in stars into the surrounding galaxy. That material can later become part of new stars and planetary systems.' },
    ],
    sources: [{ label: 'NASA · Type Ia supernovae', url: 'https://science.nasa.gov/mission/roman-space-telescope/type-ia-supernovae/' }],
  },
  {
    slug: 'pulsar', title: 'Pulsars', category: 'NEUTRON STARS', symbol: '✧', accent: '#83d3ff', summary: 'Neutron stars with a steady cosmic beat.',
    introduction: 'Pulsars are rapidly rotating neutron stars with strong magnetic fields. Radiation beams emerge near their magnetic poles; when a beam sweeps across Earth, we detect a pulse. The star is not switching on and off.',
    scene: 'The beams show directions where radiation escapes, while the magnetic field is tilted relative to the star’s spin axis. This is a simplified illustration, not to scale.',
    facts: ['We observe a neutron star as a pulsar only when its beam crosses our line of sight.', 'Neutron stars pack more mass than the Sun into a sphere roughly the size of a city.', 'Jocelyn Bell Burnell identified the first pulsar signal in 1967.', 'Some pulsars rotate hundreds of times per second.', 'A sudden change in spin is called a glitch.'],
    sections: [
      { title: 'A lighthouse in deep space', body: 'The magnetic poles do not have to line up with the rotation axis. As the neutron star spins, its radiation beams sweep around; a pulse reaches us whenever one crosses our view.' },
      { title: 'Precise cosmic clocks', body: 'Many pulsars rotate with remarkable regularity. Their timing helps scientists study gravity, dense matter, and the space between stars.' },
    ],
    sources: [{ label: 'NASA / Hubble · Pulsars', url: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-pulsars/' }],
  },
  {
    slug: 'galaxy', title: 'Spiral Galaxies', category: 'GALAXIES', symbol: '✺', accent: '#a9d7ff', summary: 'Stars, gas, and dust across sweeping arms.',
    introduction: 'A spiral galaxy is a vast, rotating collection of stars, gas, dust, and dark matter. Its disk and spiral arms are active environments where gas clouds can collapse to form stars. The Milky Way is a barred spiral.',
    scene: 'The glowing core, disk, and spiral arms are drawn as a face-on view. Actual galaxies contain far more stars and dust than this simplified animation can show.',
    facts: ['The Milky Way is a barred spiral, and our Solar System lies in one of its spiral-arm regions.', 'The Sun takes roughly 230 million years to complete one orbit around the Milky Way’s center.', 'Spiral arms are regions where material gathers; gas compression there can encourage new stars to form.', 'The Milky Way and Andromeda are moving toward one another and are expected to interact over billions of years.', 'Galaxies also come in broad elliptical and irregular shapes.'],
    sections: [
      { title: 'Arms made by motion', body: 'Spiral arms are not rigid spokes. They are patterns where material gathers as it moves through the disk, and they can encourage clouds of gas to form new stars.' },
      { title: 'Our galactic address', body: 'The Sun is far from the Milky Way’s center, in a spiral-arm region often called the Orion Arm. It completes a trip around the galaxy over hundreds of millions of years.' },
    ],
    sources: [{ label: 'NASA · Galaxy types', url: 'https://science.nasa.gov/universe/galaxies/types/' }, { label: 'NASA · Milky Way facts', url: 'https://science.nasa.gov/solar-system/solar-system-facts/' }],
  },
  {
    slug: 'physics', title: 'Physics & Maths', category: 'THE LAWS OF NATURE', symbol: '∑', accent: '#8fe2d0', summary: 'Forces, particles, and the search for unity.',
    introduction: 'The Standard Model describes known elementary particles and three fundamental interactions. It is a powerful framework, but it does not include gravity, so it is not a complete theory of everything.',
    scene: 'This chapter moves from the four fundamental interactions to the Standard Model and the question of how quantum physics might fit with gravity.',
    facts: ['The four fundamental interactions are gravity, electromagnetism, the strong interaction, and the weak interaction.', 'Photons carry the electromagnetic interaction; gluons carry the strong interaction; W and Z bosons carry the weak interaction.', 'The Higgs field is associated with the masses of many elementary particles.', 'Most of a proton’s mass comes from energy in the strong interaction, not directly from the Higgs field.', 'A complete, experimentally confirmed quantum theory of gravity remains unknown.'],
    sections: [
      { title: 'Gravity · spacetime’s geometry', body: 'General relativity describes gravity as spacetime curvature caused by energy and momentum. It works remarkably well at astronomical scales, but has not been folded into the Standard Model’s quantum description.' },
      { title: 'Electromagnetism · charge and light', body: 'Electricity and magnetism are parts of one interaction. Photons carry it; it binds electrons to nuclei and underlies light, chemistry, and most everyday contact.' },
      { title: 'Strong interaction · the glue of matter', body: 'Quantum chromodynamics describes quarks interacting through gluons. It confines quarks inside protons and neutrons; a residual strong interaction helps hold atomic nuclei together.' },
      { title: 'Weak interaction · changing identity', body: 'The weak interaction can change one quark flavour into another. It drives beta decay and reactions in stars, including steps in the proton–proton chain that powers the Sun.' },
      { title: 'The Standard Model’s edge', body: 'The model joins the electromagnetic, weak, and strong interactions. It leaves gravity and other major questions, including dark matter, outside its explanation.' },
      { title: 'Reading the Lagrangian', body: 'A Lagrangian density gathers the fields, their motion, and their interactions. Gauge fields describe forces; fermion fields describe quarks and leptons; the Higgs and Yukawa terms describe electroweak symmetry breaking and fermion couplings.' },
    ],
    sources: [{ label: 'CERN · The Standard Model', url: 'https://home.cern/science/physics/standard-model/' }, { label: 'CERN · Unified forces', url: 'https://home.cern/science/physics/unified-forces/' }, { label: 'CERN · The Higgs boson', url: 'https://home.cern/science/physics/higgs-boson/' }],
  },
  {
    slug: 'skywatching', title: 'Skywatching', category: 'THE NIGHT SKY', symbol: '✶', accent: '#a8e2e8', summary: 'Planet lineups and familiar star patterns.',
    introduction: 'The night sky changes as Earth rotates and travels around the Sun. Learning a few bright stars and asterisms gives you landmarks for finding your way.',
    scene: 'The diagrams in the full guide are simplified illustrations, not a live sky map. The real view changes with your location, date, and time.',
    facts: ['The Big Dipper is an asterism within the constellation Ursa Major.', 'Dubhe and Merak are pointer stars: trace from Merak through Dubhe to find Polaris.', 'Polaris marks the end of the Little Dipper’s handle and lies close to the north celestial pole.', 'A planetary alignment is a viewpoint effect; planets can appear close while remaining far apart.', 'Orion, Cassiopeia, the Summer Triangle, and the Pleiades are useful patterns to learn.'],
    sections: [
      { title: 'A lineup is a point of view', body: 'Planetary orbits lie close to one plane. From Earth, that plane looks like the ecliptic, a path across the sky. A conjunction means objects appear especially close from our viewpoint; they can still be millions of kilometres apart.' },
      { title: 'The Big Dipper points north', body: 'The Big Dipper’s seven stars form a familiar pattern within Ursa Major. Follow the line from Merak through Dubhe and extend it to find Polaris, the North Star.' },
      { title: 'Constellations and asterisms', body: 'Orion and Cassiopeia are constellations. The Summer Triangle joins bright stars from three constellations, and the Pleiades is a real open star cluster rather than a stick-figure pattern.' },
    ],
    sources: [{ label: 'NASA · Planetary alignments', url: 'https://science.nasa.gov/solar-system/skywatching/planetary-alignments-and-planet-parades/' }, { label: 'NASA · Skywatching', url: 'https://science.nasa.gov/solar-system/skywatching/' }, { label: 'IAU · Constellations and asterisms', url: 'https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx' }],
  },
];

export function findTopic(slug: string | string[] | undefined) {
  const normalized = Array.isArray(slug) ? slug[0] : slug;
  return topics.find((topic) => topic.slug === normalized);
}
