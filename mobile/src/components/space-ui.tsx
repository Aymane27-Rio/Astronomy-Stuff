import { Link } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Topic } from '@/data/topics';

export const colors = {
  background: '#070b14', panel: '#101a2a', panelRaised: '#142135', border: 'rgba(184, 211, 242, 0.13)',
  text: '#f4f7ff', muted: '#9aa9bf', soft: '#c7d4e4', blue: '#9fd7ff',
};

export function Screen({ children }: React.PropsWithChildren) {
  return <SafeAreaView edges={['top']} style={styles.screen}>{children}</SafeAreaView>;
}

export function ScrollScreen({ children }: React.PropsWithChildren) {
  return <SafeAreaView edges={['top']} style={styles.screen}><ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>{children}</ScrollView></SafeAreaView>;
}

export function Eyebrow({ children }: React.PropsWithChildren) {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

export function ChapterCard({ topic, onSave, saved }: { topic: Topic; onSave: () => void; saved: boolean }) {
  return (
    <View style={styles.chapterCard}>
      <Link href={{ pathname: '/chapter/[slug]', params: { slug: topic.slug } }} asChild>
        <Pressable style={styles.chapterMain} accessibilityRole="link" accessibilityLabel={`Open ${topic.title}`}>
          <View style={[styles.chapterIcon, { borderColor: `${topic.accent}55`, backgroundColor: `${topic.accent}14` }]}><Text style={{ color: topic.accent, fontSize: 22 }}>{topic.symbol}</Text></View>
          <View style={styles.chapterCopy}><Text style={styles.chapterTitle}>{topic.title}</Text><Text style={styles.chapterDescription}>{topic.summary}</Text><Text style={styles.chapterCategory}>{topic.category}</Text></View>
          <Text style={styles.arrow}>↗</Text>
        </Pressable>
      </Link>
      <Pressable onPress={onSave} style={styles.saveButton} accessibilityRole="button" accessibilityLabel={`${saved ? 'Remove from' : 'Save to'} saved topics`} accessibilityState={{ selected: saved }}>
        <Text style={[styles.saveGlyph, saved && { color: '#ffd875' }]}>{saved ? '★' : '☆'}</Text>
      </Pressable>
    </View>
  );
}

export function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  return <View style={styles.sectionHeading}><View><Eyebrow>{eyebrow}</Eyebrow><Text style={styles.sectionTitle}>{title}</Text></View>{action}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 30, gap: 22 },
  eyebrow: { color: '#90b8dc', fontSize: 10, fontWeight: '800', letterSpacing: 1.8 },
  chapterCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.panel, borderColor: colors.border, borderWidth: 1, borderRadius: 18, overflow: 'hidden', minHeight: 99 },
  chapterMain: { flex: 1, flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  chapterIcon: { width: 43, height: 43, borderWidth: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  chapterCopy: { flex: 1, gap: 3 }, chapterTitle: { color: colors.text, fontWeight: '800', fontSize: 14 },
  chapterDescription: { color: colors.soft, fontSize: 11, lineHeight: 16 }, chapterCategory: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1, marginTop: 3 },
  arrow: { color: '#8fa6c1', fontSize: 16, paddingHorizontal: 2 }, saveButton: { alignSelf: 'stretch', width: 44, alignItems: 'center', justifyContent: 'center' },
  saveGlyph: { color: '#9eacc0', fontSize: 22 }, sectionHeading: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  sectionTitle: { color: colors.text, fontWeight: '800', fontSize: 20, marginTop: 5 },
});
