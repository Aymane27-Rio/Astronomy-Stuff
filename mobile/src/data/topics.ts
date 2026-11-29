export type Topic = {
  slug: string;
  title: string;
  category: string;
  symbol: string;
  accent: string;
  summary: string;
  introduction: string;
  facts: string[];
};

export const topics: Topic[] = [
  { slug: 'solar-system', title: 'Solar System', category: 'PLANETARY SYSTEMS', symbol: '☼', accent: '#ffd875', summary: 'Eight planets orbit one star.', introduction: 'Our solar system is a family of worlds held together by the Sun’s gravity, from rocky inner planets to the distant icy reservoirs beyond Neptune.', facts: ['The Sun contains about 99.8% of the solar system’s mass.', 'The four inner planets are rocky; the outer planets are giants.', 'A planet’s path around the Sun is an ellipse, not a perfect circle.'] },
  { slug: 'black-hole', title: 'Black Holes', category: 'EXTREME GRAVITY', symbol: '◉', accent: '#d4a3ff', summary: 'Where spacetime bends deeply.', introduction: 'A black hole is a region where gravity is so strong that, inside its event horizon, nothing can escape—not even light. The bright matter sometimes seen around one is outside that boundary.', facts: ['The event horizon marks the point of no return.', 'Black holes can grow by gathering gas and merging with other black holes.', 'The Milky Way has a supermassive black hole at its center.'] },
  { slug: 'supernova', title: 'Supernovae', category: 'STELLAR EVOLUTION', symbol: '✦', accent: '#ff9e71', summary: 'A star’s life-changing finale.', introduction: 'A supernova is a powerful stellar explosion. Some happen when a massive star can no longer support itself; others occur when a white dwarf gains too much matter from a companion.', facts: ['Supernovae spread many elements made inside stars into space.', 'The remnant can become a neutron star or a black hole.', 'Not every star ends its life in a supernova.'] },
  { slug: 'pulsar', title: 'Pulsars', category: 'NEUTRON STARS', symbol: '✧', accent: '#83d3ff', summary: 'Neutron stars with a steady cosmic beat.', introduction: 'A pulsar is a rotating neutron star whose beams of radio waves or other radiation sweep across space. When a beam crosses Earth, we can detect a repeating pulse.', facts: ['Pulsars form from the collapsed cores of some massive stars.', 'Their pulses come from rotation, like a lighthouse beam sweeping past.', 'Some pulsars spin hundreds of times each second.'] },
  { slug: 'galaxy', title: 'Spiral Galaxies', category: 'GALAXIES', symbol: '✺', accent: '#a9d7ff', summary: 'Stars, gas, and dust across sweeping arms.', introduction: 'Spiral galaxies are vast rotating systems with a bright central region and curved arms rich in gas, dust, and young stars. The Milky Way is a barred spiral galaxy.', facts: ['Spiral arms are regions of enhanced density, not rigid spokes.', 'Our Sun sits in the Milky Way’s Orion Arm, far from the center.', 'A galaxy’s stars orbit its center over enormous timescales.'] },
  { slug: 'physics', title: 'Physics & Maths', category: 'THE LAWS OF NATURE', symbol: '∑', accent: '#8fe2d0', summary: 'Forces, particles, and the search for unity.', introduction: 'The Standard Model describes known elementary particles and three fundamental interactions. It is a powerful framework, but it does not include gravity, so it is not a complete theory of everything.', facts: ['The four fundamental interactions are gravity, electromagnetism, the strong interaction, and the weak interaction.', 'The Higgs field is associated with the masses of many elementary particles.', 'Physicists continue to test how gravity might fit with quantum theory.'] },
  { slug: 'skywatching', title: 'Skywatching', category: 'THE NIGHT SKY', symbol: '✶', accent: '#a8e2e8', summary: 'Planet lineups and familiar star patterns.', introduction: 'The night sky changes as Earth rotates and travels around the Sun. Learning a few bright stars and asterisms gives you landmarks for finding your way.', facts: ['The Big Dipper is an asterism within the constellation Ursa Major.', 'The two stars at the end of the Big Dipper’s bowl point approximately toward Polaris.', 'Planet lineups appear along the ecliptic because the planets orbit near the same plane.'] },
];

export function findTopic(slug: string | string[] | undefined) {
  const normalized = Array.isArray(slug) ? slug[0] : slug;
  return topics.find((topic) => topic.slug === normalized);
}
