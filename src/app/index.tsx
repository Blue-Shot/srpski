import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Switch, Text, View } from 'react-native';
import { isOpen, lessons, levels, units } from '../content';
import { findVoice, testVoice } from '../lib/speech';
import { useStore } from '../lib/store';
import { Button, C, Eyebrow, Icon, Pills, Row, ui } from '../ui';

const LEVEL_INFO: Record<(typeof levels)[number], string> = {
  Start: 'The Cyrillic alphabet',
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper intermediate',
};

function Stat({ icon, color, value, label }: { icon: 'zap' | 'book-open'; color: string; value: number; label: string }) {
  return (
    <View style={[ui.card, { flex: 1, gap: 6 }]}>
      <Icon name={icon} color={color} />
      <Text style={ui.h1}>{value}</Text>
      <Eyebrow>{label}</Eyebrow>
    </View>
  );
}

export default function Home() {
  const s = useStore();
  const [voice, setVoice] = useState('');
  const [test, setTest] = useState('');
  useEffect(() => {
    findVoice().then((v) =>
      setVoice(!v ? 'No Serbian voice found. On iPhone: Settings → Accessibility → Read & Speak → Voices → Croatian → download Lana.'
        : `Voice: ${v.name} (${v.lang})`),
    );
  }, []);

  const due = s.dueWords().length;
  const next = lessons.find((l) => !s.done[l.id]);
  const listen = lessons.filter((l) => l.title === 'Dialogue' && s.done[l.id]).at(-1);

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Stat icon="zap" color={C.orange} value={s.streakNow} label="Day streak" />
        <Stat icon="book-open" color={C.blue} value={Object.keys(s.cards).length} label="Words learned" />
      </View>

      <View style={ui.card}>
        <Eyebrow>Today · about 30 min</Eyebrow>
        {next && (
          <View style={{ gap: 4 }}>
            <Text style={ui.dim}>{next.unit.level} · {next.unit.title}</Text>
            <Text style={ui.h2}>{next.title}</Text>
          </View>
        )}
        {next && <Button icon="play" label="Continue learning" onPress={() => router.push(`/lesson/${next.id}`)} />}
        <Button kind="soft" icon="layers" label={due ? `Review ${due} flashcards` : Object.keys(s.cards).length ? 'No flashcards due right now' : 'Flashcards start after your first word lesson'} disabled={!due} onPress={() => router.push('/review')} />
        {listen && <Button kind="soft" icon="headphones" label={`Listen again: ${listen.unit.title}`} onPress={() => router.push(`/lesson/${listen.id}`)} />}
      </View>

      {levels.map((level) => (
        <View key={level} style={{ gap: 10, marginTop: 6 }}>
          <Eyebrow style={{ paddingHorizontal: 4 }}>{`${level === 'Start' ? 'Start' : `Level ${level}`} · ${LEVEL_INFO[level]}`}</Eyebrow>
          <View style={ui.list}>
            {units.filter((u) => u.level === level).map((u, i, arr) => {
              const ls = lessons.filter((l) => l.unit === u);
              const doneCount = ls.filter((l) => s.done[l.id]).length;
              const open = isOpen(ls[0].id, s.done);
              const finished = doneCount === ls.length;
              return (
                <Row key={u.id} title={u.title} sub={u.goal} progress={doneCount / ls.length} last={i === arr.length - 1}
                  icon={finished ? 'check-circle' : open ? 'chevron-right' : 'lock'} iconColor={finished ? C.good : open ? C.dim : C.muted}
                  disabled={!open} onPress={() => router.push(`/unit/${u.id}`)} />
              );
            })}
          </View>
        </View>
      ))}

      <View style={[ui.card, { marginTop: 6 }]}>
        <Eyebrow>Settings</Eyebrow>
        <Pills options={[['cyr', 'Ћирилица'], ['lat', 'Latinica']]} value={s.script} onChange={(script) => s.set({ script })} />
        {s.script === 'cyr' && (
          <View style={[ui.row, { alignItems: 'center', justifyContent: 'space-between', flexWrap: 'nowrap' }]}>
            <Text style={ui.body}>Show Latin under Cyrillic</Text>
            <Switch value={s.helper} onValueChange={(helper) => s.set({ helper })} trackColor={{ true: C.brand, false: C.card }} thumbColor={C.text} />
          </View>
        )}
        {!!voice && <Text style={ui.dim}>{voice}</Text>}
        <Button kind="soft" icon="volume-2" label="Test voice" onPress={() => testVoice(setTest)} />
        {!!test && <Text style={ui.dim}>{test}</Text>}
      </View>
    </ScrollView>
  );
}
