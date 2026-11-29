import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Eyebrow, ScrollScreen, colors } from '@/components/space-ui';
import { findTopic } from '@/data/topics';
import { useSavedTopics } from '@/hooks/use-saved-topics';

export default function ChapterScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const topic = findTopic(slug);
  const { saved, toggle } = useSavedTopics();
  if (!topic) return <><Stack.Screen options={{ title: 'Chapter not found' }} /><View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14 }}><Text style={{ color: colors.text, fontSize: 20, fontWeight: '800' }}>We couldn’t find that chapter.</Text><Link href="/explore" style={{ color: colors.blue }}>Back to Explore</Link></View></>;
  const isSaved = saved.includes(topic.slug);
  return (
    <>
      <Stack.Screen options={{ title: topic.title, headerShown: false }} />
      <ScrollScreen>
        <Link href="/explore" asChild><Pressable style={{ paddingVertical: 8 }}><Text style={{ color: colors.blue, fontSize: 12, fontWeight: '800' }}>‹  Back to Explore</Text></Pressable></Link>
        <View style={{ height: 194, borderRadius: 24, backgroundColor: '#101c2d', borderWidth: 1, borderColor: `${topic.accent}44`, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <View style={{ position: 'absolute', width: 240, height: 90, borderRadius: 180, borderWidth: 1, borderColor: `${topic.accent}44`, transform: [{ rotate: '-16deg' }] }} />
          <View style={{ position: 'absolute', width: 175, height: 68, borderRadius: 150, borderWidth: 1, borderColor: `${topic.accent}33`, transform: [{ rotate: '-16deg' }] }} />
          <Text style={{ fontSize: 53, color: topic.accent, textShadowColor: `${topic.accent}88`, textShadowRadius: 25 }}>{topic.symbol}</Text>
        </View>
        <View style={{ gap: 11 }}><Eyebrow>{topic.category}</Eyebrow><Text style={{ color: colors.text, fontSize: 33, lineHeight: 38, fontWeight: '900', letterSpacing: -1 }}>{topic.title}</Text><Text style={{ color: colors.soft, fontSize: 15, lineHeight: 24 }}>{topic.introduction}</Text></View>
        <Pressable onPress={() => toggle(topic.slug)} style={{ padding: 15, alignItems: 'center', borderRadius: 15, borderWidth: 1, borderColor: `${topic.accent}55`, backgroundColor: `${topic.accent}12` }}><Text style={{ color: topic.accent, fontSize: 12, fontWeight: '800' }}>{isSaved ? '★  Saved on this device' : '☆  Save this chapter'}</Text></Pressable>
        <View style={{ gap: 12 }}><Eyebrow>THINGS TO TAKE WITH YOU</Eyebrow>{topic.facts.map((fact, index) => <View key={fact} style={{ flexDirection: 'row', gap: 12, padding: 15, backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.border, borderRadius: 16 }}><Text style={{ color: topic.accent, fontSize: 12, fontWeight: '900' }}>0{index + 1}</Text><Text style={{ flex: 1, color: colors.soft, fontSize: 12, lineHeight: 19 }}>{fact}</Text></View>)}</View>
        <Text style={{ color: '#718097', fontSize: 10, lineHeight: 16 }}>A starting point for exploration. The full website chapter has additional illustrations and detail.</Text>
      </ScrollScreen>
    </>
  );
}
