import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { lessons } from '../../content';
import { Exercise } from '../../Exercise';
import { stopSpeech } from '../../lib/speech';
import { useStore } from '../../lib/store';
import { Bar, Button, C, Icon, ui } from '../../ui';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <LessonRun key={id} id={id} />; // fresh state when "Next" swaps in another lesson
}

function LessonRun({ id }: { id: string }) {
  const s = useStore();
  const insets = useSafeAreaInsets();
  const lesson = lessons.find((l) => l.id === id)!;
  const [queue, setQueue] = useState(() => lesson.make());
  const [i, setI] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; answer: string; note?: string } | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => () => void stopSpeech(), []);

  const next = () => {
    setFb(null);
    if (i + 1 < queue.length) return setI(i + 1);
    s.finishLesson(lesson.id, lesson.words);
    setFinished(true);
  };
  const answer = (ok: boolean, ans: string, note?: string) => {
    setFb({ ok, answer: ans, note });
    if (!ok) setQueue((q) => [...q, q[i]]); // wrong answers come back at the end
  };

  if (finished) {
    const after = lessons[lessons.indexOf(lesson) + 1];
    return (
      <View style={[ui.screen, { flex: 1, justifyContent: 'center' }]}>
        <Stack.Screen options={{ title: lesson.title }} />
        <View style={{ alignSelf: 'center', padding: 18, borderRadius: 999, backgroundColor: C.goodBg, borderWidth: 1, borderColor: 'rgba(52,211,153,0.3)' }}>
          <Icon name="check" size={40} color={C.good} />
        </View>
        <Text style={[ui.h1, { textAlign: 'center' }]}>Lesson done</Text>
        {lesson.words.length > 0 && <Text style={[ui.dim, { textAlign: 'center' }]}>{lesson.words.length} words added to your flashcards</Text>}
        {after && <Button icon="arrow-right" label={`Next: ${after.title}`} onPress={() => router.replace(`/lesson/${after.id}`)} />}
        <Button kind="soft" icon="home" label="Back home" onPress={() => router.dismissAll()} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: `${lesson.unit.title} · ${lesson.title}` }} />
      <View style={{ padding: 16, paddingBottom: 0 }}><Bar value={i / queue.length} /></View>
      <ScrollView contentContainerStyle={ui.screen} keyboardShouldPersistTaps="handled">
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
