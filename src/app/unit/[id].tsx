import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { isOpen, lessons, units } from '../../content';
import { say } from '../../lib/speech';
import { useStore } from '../../lib/store';
import { C, Eyebrow, Icon, Row, Sr, ui } from '../../ui';

export default function UnitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = useStore();
  const unit = units.find((u) => u.id === id)!;
  const ls = lessons.filter((l) => l.unit === unit);
  const words = [...unit.words, ...(unit.more ?? [])];

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <Stack.Screen options={{ title: unit.title }} />
      <View style={{ gap: 4, paddingHorizontal: 4 }}>
        <Eyebrow>{`${unit.level} · ${ls.filter((l) => s.done[l.id]).length} of ${ls.length} lessons done`}</Eyebrow>
        <Text style={ui.dim}>{unit.goal}</Text>
      </View>

      <View style={ui.list}>
        {ls.map((l, i) => {
          const open = isOpen(l.id, s.done);
          const done = !!s.done[l.id];
          return (
            <Row key={l.id} title={l.title} last={i === ls.length - 1} disabled={!open}
              icon={done ? 'check-circle' : open ? 'play-circle' : 'lock'} iconColor={done ? C.good : open ? C.blue : C.muted}
              onPress={() => router.push(`/lesson/${l.id}`)} />
          );
        })}
      </View>

      <Eyebrow style={{ paddingHorizontal: 4, marginTop: 6 }}>{`Words in this unit · ${words.length}`}</Eyebrow>
      <View style={ui.list}>
        {words.map(([sr, en], i) => (
          <Pressable key={sr} onPress={() => say(sr)}
            style={({ pressed }) => [ui.rowItem, i < words.length - 1 && ui.rowLine, pressed && { backgroundColor: C.card }]}>
            <View style={{ flex: 1 }}><Sr t={sr} style={ui.optionText} /></View>
            <Text style={[ui.dim, { flex: 1, textAlign: 'right' }]}>{en}</Text>
            <Icon name="volume-2" size={16} color={C.muted} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
