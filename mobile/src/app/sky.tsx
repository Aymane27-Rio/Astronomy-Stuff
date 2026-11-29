import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Eyebrow, ScrollScreen, colors } from '@/components/space-ui';

const skyFacts = [
  { icon: '✦', title: 'The Big Dipper', text: 'A familiar asterism in Ursa Major. Its two pointer stars help you find Polaris.' },
  { icon: '✧', title: 'The Little Dipper', text: 'Polaris marks the end of its handle and sits close to the north celestial pole.' },
  { icon: '☼', title: 'Planet lineups', text: 'Planets appear along the ecliptic, the Sun’s apparent path across our sky.' },
  { icon: '⌖', title: 'Look from Earth', text: 'The sky changes with your location, the season, and the time of night.' },
];

export default function SkyScreen() {
  return (
    <ScrollScreen>
      <View style={{ gap: 9, paddingTop: 14 }}><Eyebrow>A GUIDE FOR WHEN YOU LOOK UP</Eyebrow><Text style={{ color: colors.text, fontSize: 35, lineHeight: 39, fontWeight: '900', letterSpacing: -1 }}>The night{'\n'}is yours.</Text><Text style={{ color: colors.soft, fontSize: 13, lineHeight: 20 }}>Learn the shapes and motions that make the sky feel familiar.</Text></View>
      <View style={{ overflow: 'hidden', padding: 19, minHeight: 150, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(142,192,237,.23)', backgroundColor: '#101c2d', justifyContent: 'space-between' }}>
        <View style={{ position: 'absolute', width: 180, height: 180, borderRadius: 100, borderWidth: 1, borderColor: 'rgba(148,202,255,.22)', right: -22, top: -65, transform: [{ rotate: '-25deg' }] }} />
        <Eyebrow>PLANETS IN VIEW</Eyebrow><Text style={{ color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 26 }}>One path across the sky</Text><Text style={{ color: colors.soft, fontSize: 12, lineHeight: 18, maxWidth: 275 }}>Their separate orbits appear along a shared arc from our viewpoint on Earth.</Text>
      </View>
      <View style={{ gap: 12 }}><Eyebrow>FIND THE PATTERNS</Eyebrow><Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginTop: -8 }}>Look a little closer</Text></View>
      <View style={{ gap: 10 }}>{skyFacts.map((fact) => <View key={fact.title} style={{ flexDirection: 'row', gap: 13, padding: 15, borderRadius: 17, backgroundColor: colors.panel, borderColor: colors.border, borderWidth: 1 }}><Text style={{ color: '#a9d9ff', fontSize: 21, width: 27 }}>{fact.icon}</Text><View style={{ flex: 1, gap: 4 }}><Text style={{ color: colors.text, fontWeight: '800', fontSize: 13 }}>{fact.title}</Text><Text style={{ color: colors.soft, fontSize: 11, lineHeight: 17 }}>{fact.text}</Text></View></View>)}</View>
      <Link href="/chapter/skywatching" asChild><Pressable style={{ padding: 16, borderRadius: 16, backgroundColor: '#15263a', alignItems: 'center' }}><Text style={{ color: '#b6ddff', fontWeight: '800', fontSize: 12 }}>Open the Skywatching chapter  ↗</Text></Pressable></Link>
      <Text style={{ color: '#718097', fontSize: 10, lineHeight: 16 }}>Sky events vary with your location and date. This guide shares evergreen observing tips, not live predictions.</Text>
    </ScrollScreen>
  );
}
