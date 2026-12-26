import { useMemo, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { ChapterCard, Eyebrow, ScrollScreen, colors } from '@/components/space-ui';
import { topics } from '@/data/topics';
import { useSavedTopics } from '@/hooks/use-saved-topics';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const { saved, toggle } = useSavedTopics();
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    return topics.filter((topic) => {
      const searchable = [topic.title, topic.category, topic.summary, topic.introduction, topic.scene,
        ...topic.facts, ...topic.sections.flatMap((section) => [section.title, section.body]), ...topic.sources.map((source) => source.label)].join(' ');
      return searchable.toLowerCase().includes(term);
    });
  }, [query]);

  return (
    <ScrollScreen>
      <View style={{ gap: 8, paddingTop: 14 }}><Eyebrow>THE COSMIC LIBRARY</Eyebrow><Text style={{ color: colors.text, fontSize: 34, fontWeight: '900', letterSpacing: -1 }}>Explore.</Text><Text style={{ color: colors.soft, fontSize: 13, lineHeight: 20 }}>Choose a subject and follow your curiosity.</Text></View>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search the universe" placeholderTextColor="#76869c" returnKeyType="search" clearButtonMode="while-editing" style={{ backgroundColor: '#111b2a', borderColor: colors.border, borderWidth: 1, borderRadius: 15, paddingHorizontal: 16, paddingVertical: 13, color: colors.text, fontSize: 13 }} accessibilityLabel="Search astronomy topics" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Eyebrow>ALL CHAPTERS</Eyebrow><Text style={{ color: colors.muted, fontSize: 11 }}>{matches.length} {matches.length === 1 ? 'topic' : 'topics'}</Text></View>
      <View style={{ gap: 10 }}>{matches.map((topic) => <ChapterCard key={topic.slug} topic={topic} saved={saved.includes(topic.slug)} onSave={() => toggle(topic.slug)} />)}</View>
      {matches.length === 0 && <Text style={{ color: colors.muted, textAlign: 'center', paddingVertical: 36 }}>No chapters match that search. Try another space word.</Text>}
    </ScrollScreen>
  );
}
