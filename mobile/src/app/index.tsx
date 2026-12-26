import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Eyebrow, ScrollScreen, SectionHeading, colors } from '@/components/space-ui';
import { topics } from '@/data/topics';

const stars = [[8,11,2],[19,20,3],[32,6,2],[45,15,2],[60,7,3],[81,16,2],[92,8,3],[13,42,2],[28,52,3],[72,46,2],[89,57,2],[7,72,3],[37,86,2],[67,78,3],[94,88,2]];

export default function DiscoverScreen() {
  const closeToHome = topics.find((topic) => topic.slug === 'solar-system')!;
  const quickTopics = topics.filter((topic) => ['black-hole', 'supernova', 'galaxy'].includes(topic.slug));
  return (
    <ScrollScreen>
      <View style={styles.header}>
        <View style={styles.brandMark}><Text style={styles.brandStar}>✦</Text></View>
        <View style={styles.brandCopy}><Text style={styles.brandName}>COSMIC</Text><Text style={styles.brandSub}>PHENOMENA</Text></View>
        <View style={styles.guest}><View style={styles.guestDot} /><Text style={styles.guestLabel}>GUEST</Text></View>
      </View>
      <View style={styles.intro}><Eyebrow>YOUR COSMIC FIELD GUIDE</Eyebrow><Text style={styles.title}>Explore the{'\n'}<Text style={styles.titleAccent}>universe.</Text></Text><Text style={styles.subtitle}>Big questions. Beautiful worlds.{'\n'}Start anywhere.</Text></View>
      <Link href={{ pathname: '/chapter/[slug]', params: { slug: closeToHome.slug } }} asChild>
        <Pressable style={styles.feature} accessibilityRole="link">
          <View style={styles.featureArt}>
            {stars.map(([left, top, size], index) => <View key={index} style={[styles.star, { left: `${left}%`, top: `${top}%`, width: size, height: size }]} />)}
            <View style={[styles.orbit, styles.orbitOne]} /><View style={[styles.orbit, styles.orbitTwo]} /><View style={[styles.orbit, styles.orbitThree]} />
            <View style={styles.sun} /><View style={styles.planet} /><View style={styles.moon} />
          </View>
          <View style={styles.featureCopy}><Eyebrow>START CLOSE TO HOME</Eyebrow><Text style={styles.featureTitle}>Our Solar System</Text><Text style={styles.featureBody}>Eight planets. One extraordinary neighborhood.</Text><Text style={styles.featureLink}>Explore the planets  ↗</Text></View>
        </Pressable>
      </Link>
      <SectionHeading eyebrow="PICK A PATH" title="Explore by wonder" action={<Link href="/explore" style={styles.seeAll}>See all  →</Link>} />
      <View style={styles.quickGrid}>{quickTopics.map((topic) => <Link key={topic.slug} href={{ pathname: '/chapter/[slug]', params: { slug: topic.slug } }} asChild><Pressable style={styles.quickCard}><Text style={[styles.quickIcon, { color: topic.accent }]}>{topic.symbol}</Text><Text style={styles.quickLabel}>{topic.slug === 'supernova' ? 'Star deaths' : topic.slug === 'galaxy' ? 'Galaxies' : 'Black holes'}</Text></Pressable></Link>)}</View>
      <Link href="/explore" asChild><Pressable style={styles.newTopics}><View style={styles.newTopicsMark}><Text style={styles.newTopicsGlyph}>☾</Text></View><View style={styles.newTopicsCopy}><Eyebrow>NEW CHAPTERS</Eyebrow><Text style={styles.newTopicsTitle}>Moon & atmosphere</Text><Text style={styles.newTopicsBody}>Blood moons, supermoons, and why sunlight makes our sky blue.</Text><Text style={styles.newTopicsLink}>Explore the new topics  ↗</Text></View></Pressable></Link>
      <Link href="/sky" asChild><Pressable style={styles.skyPromo}><View style={styles.skyGlyph}><Text style={styles.skyGlyphText}>✧</Text></View><View style={styles.skyText}><Eyebrow>LOOK UP</Eyebrow><Text style={styles.skyTitle}>Get to know your sky</Text><Text style={styles.skyBody}>Planet lineups, Polaris, and the constellations in between.</Text><Text style={styles.skyLink}>Open sky guide  ↗</Text></View></Pressable></Link>
      <Text style={styles.footnote}>A universe of ideas, made easier to explore.</Text>
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 5, gap: 9 }, brandMark: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#18263a', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(159,215,255,.28)' },
  brandStar: { color: '#a6dcff', fontSize: 20 }, brandCopy: { gap: 1 }, brandName: { color: colors.text, fontSize: 12, fontWeight: '900', letterSpacing: 2 }, brandSub: { color: colors.muted, fontSize: 8, fontWeight: '700', letterSpacing: 2.4 },
  guest: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 20, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 11, paddingVertical: 7, backgroundColor: '#0d1421' }, guestDot: { width: 6, height: 6, borderRadius: 4, backgroundColor: '#84ddb3' }, guestLabel: { color: '#b8c5d8', fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  intro: { gap: 10, paddingTop: 9 }, title: { color: colors.text, fontSize: 39, lineHeight: 42, fontWeight: '900', letterSpacing: -1.3 }, titleAccent: { color: '#9fd7ff' }, subtitle: { color: colors.soft, fontSize: 14, lineHeight: 21 },
  feature: { overflow: 'hidden', backgroundColor: '#101b2b', borderRadius: 23, borderWidth: 1, borderColor: colors.border }, featureArt: { height: 188, backgroundColor: '#07101d', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }, star: { position: 'absolute', backgroundColor: '#d8edff', borderRadius: 4, opacity: .8 },
  orbit: { position: 'absolute', borderColor: 'rgba(142,192,237,.32)', borderWidth: 1, borderRadius: 200 }, orbitOne: { width: 128, height: 57, transform: [{ rotate: '-20deg' }] }, orbitTwo: { width: 206, height: 91, transform: [{ rotate: '-20deg' }] }, orbitThree: { width: 287, height: 126, transform: [{ rotate: '-20deg' }] },
  sun: { width: 55, height: 55, borderRadius: 30, backgroundColor: '#ffd568', shadowColor: '#ffb63c', shadowOpacity: .9, shadowRadius: 27, elevation: 10 }, planet: { position: 'absolute', top: '46%', right: '25%', width: 12, height: 12, borderRadius: 8, backgroundColor: '#65b8ff' }, moon: { position: 'absolute', top: '33%', left: '32%', width: 6, height: 6, borderRadius: 4, backgroundColor: '#d6c8b3' },
  featureCopy: { padding: 17, gap: 7 }, featureTitle: { color: colors.text, fontSize: 20, fontWeight: '900' }, featureBody: { color: colors.soft, fontSize: 12, lineHeight: 18 }, featureLink: { color: '#a9dcff', fontSize: 12, fontWeight: '800', marginTop: 4 },
  seeAll: { color: '#a9dcff', fontSize: 11, fontWeight: '800', paddingBottom: 2 }, quickGrid: { flexDirection: 'row', gap: 10, marginTop: -12 }, quickCard: { flex: 1, minHeight: 89, alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 17, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.panel }, quickIcon: { fontSize: 20 }, quickLabel: { color: colors.soft, fontSize: 10, fontWeight: '700' },
  newTopics: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 17, borderRadius: 21, borderWidth: 1, borderColor: 'rgba(255,140,130,.25)', backgroundColor: '#1b1720' }, newTopicsMark: { width: 47, height: 47, borderRadius: 16, backgroundColor: 'rgba(255,140,130,.11)', alignItems: 'center', justifyContent: 'center' }, newTopicsGlyph: { fontSize: 25, color: '#ff9c91' }, newTopicsCopy: { flex: 1, gap: 5 }, newTopicsTitle: { color: colors.text, fontWeight: '800', fontSize: 15 }, newTopicsBody: { color: colors.soft, fontSize: 11, lineHeight: 16 }, newTopicsLink: { color: '#ffaaa0', fontSize: 11, fontWeight: '800', marginTop: 4 },
  skyPromo: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 17, borderRadius: 21, borderWidth: 1, borderColor: 'rgba(110,183,255,.25)', backgroundColor: '#0e1b2b' }, skyGlyph: { width: 47, height: 47, borderRadius: 16, backgroundColor: 'rgba(121,183,255,.11)', alignItems: 'center', justifyContent: 'center' }, skyGlyphText: { fontSize: 25, color: '#a9d9ff' }, skyText: { flex: 1, gap: 5 }, skyTitle: { color: colors.text, fontWeight: '800', fontSize: 15 }, skyBody: { color: colors.soft, fontSize: 11, lineHeight: 16 }, skyLink: { color: '#a9dcff', fontSize: 11, fontWeight: '800', marginTop: 4 }, footnote: { color: '#718097', textAlign: 'center', fontSize: 10, paddingVertical: 5 },
});
