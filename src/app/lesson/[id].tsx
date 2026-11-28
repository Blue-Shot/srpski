import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { lessons } from '../../content';
import { Exercise } from '../../Exercise';
import type { Ex } from '../../lib/lessons';
import { say, stopSpeech } from '../../lib/speech';
import { useStore } from '../../lib/store';
import { Bar, Button, C, Eyebrow, Icon, Sr, ui } from '../../ui';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <LessonRun key={id} id={id} />; // fresh state when "Next" swaps in another lesson
}

// What the question asked, for the mistakes list in the summary.
function question(ex: Ex, sr: (t: string) => string) {
  switch (ex.kind) {
    case 'choose': return ex.prompt ? (ex.promptSr ? sr(ex.prompt) : ex.prompt) : ex.q;
    case 'type': return ex.audio ? 'Type what you hear' : ex.prompt;
    case 'gap': return ex.en;
    case 'tiles': return ex.listen ? 'Build what you hear' : ex.en;
    default: return '';
  }
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={[ui.card, { flex: 1, gap: 4, alignItems: 'center' }]}>
      <Text style={ui.h1}>{value}</Text>
      <Eyebrow>{label}</Eyebrow>
    </View>
  );
}

function LessonRun({ id }: { id: string }) {
  const s = useStore();
  const insets = useSafeAreaInsets();
  const lesson = lessons.find((l) => l.id === id)!;
  const [queue, setQueue] = useState(() => lesson.make());
  const [base] = useState(queue.length); // anything past this point is a retry of a mistake
  const [i, setI] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; answer: string; note?: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState(0);
  const [missed, setMissed] = useState<{ q: string; answer: string }[]>([]);
  const [startedAt] = useState(Date.now);
  const [endedAt, setEndedAt] = useState(0);

  useEffect(() => () => void stopSpeech(), []);

  const next = () => {
    setFb(null);
    if (i + 1 < queue.length) return setI(i + 1);
    s.finishLesson(lesson.id, lesson.words);
    setEndedAt(Date.now());
    setFinished(true);
  };
  const answer = (ok: boolean, ans: string, note?: string) => {
    setFb({ ok, answer: ans, note });
    if (i < base) {
      setAnswered((n) => n + 1);
      if (!ok) setMissed((m) => [...m, { q: question(queue[i], s.sr), answer: ans }]);
    }
    if (!ok) setQueue((q) => [...q, q[i]]); // wrong answers come back at the end
  };

  if (finished) {
    const after = lessons[lessons.indexOf(lesson) + 1];
    const mins = Math.max(1, Math.round((endedAt - startedAt) / 60000));
    return (
      <ScrollView contentContainerStyle={[ui.screen, { paddingBottom: 24 + insets.bottom }]}>
        <Stack.Screen options={{ title: lesson.title }} />
        <View style={{ alignSelf: 'center', padding: 18, borderRadius: 999, backgroundColor: C.goodBg, borderWidth: 1, borderColor: 'rgba(52,211,153,0.3)' }}>
          <Icon name="check" size={40} color={C.good} />
        </View>
        <Text style={[ui.h1, { textAlign: 'center' }]}>Lesson done</Text>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          {answered > 0 && <Stat value={`${answered - missed.length}/${answered}`} label="Right first try" />}
          <Stat value={`${mins} min`} label="Time" />
          {lesson.words.length > 0 && <Stat value={`${lesson.words.length}`} label="New words" />}
        </View>

        {answered > 0 && missed.length === 0 && <Text style={[ui.body, { textAlign: 'center', color: C.good }]}>No mistakes. Odlično!</Text>}
        {missed.length > 0 && (
          <>
            <Eyebrow style={{ paddingHorizontal: 4, marginTop: 6 }}>{`Mistakes to remember · ${missed.length}`}</Eyebrow>
            <View style={ui.list}>
              {missed.map((m, k) => (
                <View key={k} style={[ui.rowItem, { flexDirection: 'column', alignItems: 'flex-start', gap: 4 }, k < missed.length - 1 && ui.rowLine]}>
                  <Text style={ui.dim}>{m.q}</Text>
                  <Text style={[ui.body, { color: C.good }]}>{m.answer}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {lesson.words.length > 0 && (
          <>
            <Eyebrow style={{ paddingHorizontal: 4, marginTop: 6 }}>Added to your flashcards</Eyebrow>
            <View style={ui.list}>
              {lesson.words.map(([sr, en], k) => (
                <Pressable key={sr} onPress={() => say(sr)}
                  style={({ pressed }) => [ui.rowItem, k < lesson.words.length - 1 && ui.rowLine, pressed && { backgroundColor: C.card }]}>
                  <View style={{ flex: 1 }}><Sr t={sr} style={ui.optionText} /></View>
                  <Text style={[ui.dim, { flex: 1, textAlign: 'right' }]}>{en}</Text>
                  <Icon name="volume-2" size={16} color={C.muted} />
                </Pressable>
              ))}
            </View>
          </>
        )}

        {after && <Button icon="arrow-right" label={`Next: ${after.title}`} onPress={() => router.replace(`/lesson/${after.id}`)} />}
        <Button kind="soft" icon="home" label="Back home" onPress={() => router.dismissAll()} />
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: `${lesson.unit.title} · ${lesson.title}` }} />
      <View style={{ padding: 16, paddingBottom: 0 }}><Bar value={i / queue.length} /></View>
      <ScrollView contentContainerStyle={ui.screen} keyboardShouldPersistTaps="handled">
        {i >= base && (
          <View style={[ui.row, { alignItems: 'center', alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: C.badBg, borderWidth: 1, borderColor: 'rgba(255,107,112,0.3)' }]}>
            <Icon name="rotate-ccw" size={14} color={C.red} />
            <Text style={[ui.dim, { color: C.red }]}>Mistake from earlier · try again</Text>
          </View>
        )}
        <View pointerEvents={fb ? 'none' : 'auto'}>
          <Exercise key={i} ex={queue[i]} onAnswer={answer} onNext={next} />
        </View>
      </ScrollView>
      {fb && (
        <View style={{
          backgroundColor: C.panel, borderTopWidth: 1, borderTopColor: fb.ok ? 'rgba(52,211,153,0.4)' : 'rgba(255,107,112,0.4)',
          padding: 16, paddingBottom: 16 + insets.bottom, gap: 10,
        }}>
          <View style={[ui.row, { alignItems: 'center' }]}>
            <Icon name={fb.ok ? 'check-circle' : 'x-circle'} size={22} color={fb.ok ? C.good : C.red} />
            <Text style={[ui.h2, { color: fb.ok ? C.good : C.red }]}>{fb.ok ? 'Correct' : 'Not quite'}</Text>
          </View>
          {fb.note && <Text style={ui.dim}>{fb.note}</Text>}
          {!fb.ok && <Text style={ui.dim}>This question will come back at the end.</Text>}
          {(!fb.ok || fb.note) && (
            <View style={{ gap: 2 }}>
              <Text style={ui.helper}>Correct answer</Text>
              <Text style={ui.body}>{fb.answer}</Text>
            </View>
          )}
          <Button label="Continue" onPress={next} />
        </View>
      )}
    </View>
  );
}
