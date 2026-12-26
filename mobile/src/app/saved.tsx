import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { ChapterCard, Eyebrow, ScrollScreen, colors } from '@/components/space-ui';
import { topics } from '@/data/topics';
import { useSavedTopics } from '@/hooks/use-saved-topics';

export default function SavedScreen() {
  const { saved, ready, toggle } = useSavedTopics();
  const chapters = topics.filter((topic) => saved.includes(topic.slug));
  return (
    <ScrollScreen>
      <View style={{ gap: 8, paddingTop: 14 }}><Eyebrow>YOUR OWN LITTLE UNIVERSE</Eyebrow><Text style={{ color: colors.text, fontSize: 35, fontWeight: '900', letterSpacing: -1 }}>Saved.</Text><Text style={{ color: colors.soft, fontSize: 13, lineHeight: 20 }}>Keep the topics you want to revisit close at hand.</Text></View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderRadius: 16, borderColor: 'rgba(143,226,208,.2)', borderWidth: 1, backgroundColor: 'rgba(143,226,208,.07)' }}><Text style={{ color: '#8fe2d0', fontSize: 21 }}>⌑</Text><Text style={{ color: colors.soft, fontSize: 11, lineHeight: 17, flex: 1 }}>Saved on this device only.{'\n'}<Text style={{ color: colors.text, fontWeight: '800' }}>No account or registration needed.</Text></Text></View>
      {!ready ? <Text style={{ color: colors.muted, textAlign: 'center', paddingVertical: 35 }}>Opening your saved sky…</Text> : chapters.length > 0 ? <View style={{ gap: 10 }}>{chapters.map((topic) => <ChapterCard key={topic.slug} topic={topic} saved onSave={() => toggle(topic.slug)} />)}</View> : <View style={{ alignItems: 'center', paddingHorizontal: 20, paddingVertical: 35, gap: 12, borderRadius: 22, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.panel }}><Text style={{ color: '#a9d9ff', fontSize: 34 }}>✧</Text><Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>Your sky is wide open.</Text><Text style={{ color: colors.soft, textAlign: 'center', fontSize: 12, lineHeight: 19 }}>Save a chapter from Explore and it will be waiting here on this device.</Text><Link href="/explore" asChild><Pressable style={{ marginTop: 5, paddingHorizontal: 16, paddingVertical: 11, borderRadius: 13, backgroundColor: '#1a2d43' }}><Text style={{ color: '#b6ddff', fontWeight: '800', fontSize: 11 }}>Browse chapters</Text></Pressable></Link></View>}
    </ScrollScreen>
  );
}
