import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Rating, type Grade } from 'ts-fsrs';
import { shuffle } from '../lib/lessons';
import { say } from '../lib/speech';
import { useStore } from '../lib/store';
import { AudioButtons, Bar, Button, C, Icon, Sr, ui } from '../ui';

const GRADES: [Grade, string, string][] = [
  [Rating.Again, 'Again', C.red],
  [Rating.Hard, 'Hard', C.orange],
  [Rating.Good, 'Good', C.good],
  [Rating.Easy, 'Easy', C.blue],
];

export default function Review() {
  const s = useStore();
  const [queue, setQueue] = useState(() => shuffle(s.dueWords()).slice(0, 100));
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [openedAt] = useState(Date.now);
  const sr = queue[i];
  const enFront = i % 2 === 1; // half the cards ask you to recall the Serbian word

  useEffect(() => {
    if (sr && (shown || !enFront)) say(sr);
  }, [sr, shown, enFront]);

  if (!sr) {
    const nextDue = Math.min(...Object.values(s.cards).map((c) => new Date(c.card.due).getTime()));
    const hours = Math.max(0, Math.round((nextDue - openedAt) / 36e5));
    return (
      <View style={[ui.screen, { flex: 1, justifyContent: 'center' }]}>
        <Stack.Screen options={{ title: 'Flashcards' }} />
        <View style={{ alignSelf: 'center', padding: 18, borderRadius: 999, backgroundColor: C.goodBg, borderWidth: 1, borderColor: 'rgba(52,211,153,0.3)' }}>
          <Icon name="check" size={40} color={C.good} />
        </View>
        <Text style={[ui.h1, { textAlign: 'center' }]}>All reviews done</Text>
        {isFinite(nextDue) && <Text style={[ui.dim, { textAlign: 'center' }]}>Next card is due in about {hours} hour{hours === 1 ? '' : 's'}.</Text>}
      </View>
    );
  }

  const rate = (g: Grade) => {
    s.review(sr, g);
    if (g === Rating.Again) setQueue([...queue, sr]);
    setShown(false);
    setI(i + 1);
  };

  return (
    <View style={[ui.screen, { flex: 1 }]}>
      <Stack.Screen options={{ title: `Flashcards · ${queue.length - i} left` }} />
      <Bar value={i / queue.length} />
      <View style={[ui.card, { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }]}>
        {enFront ? <Text style={ui.big}>{s.cards[sr].en}</Text> : <Sr t={sr} style={ui.big} />}
        {shown && (
          <>
            <View style={{ height: 1, backgroundColor: C.line, alignSelf: 'stretch' }} />
            {enFront ? <Sr t={sr} style={ui.big} /> : <Text style={ui.h2}>{s.cards[sr].en}</Text>}
          </>
        )}
        {(shown || !enFront) && <AudioButtons text={sr} />}
      </View>
      {shown ? (
        <View style={[ui.row, { flexWrap: 'nowrap' }]}>
          {GRADES.map(([g, label, color]) => (
            <Pressable key={label} onPress={() => rate(g)}
              style={({ pressed }) => [ui.btn, ui.btnSoft, { flex: 1, paddingHorizontal: 4, borderColor: color }, pressed && { opacity: 0.7 }]}>
              <Text style={[ui.btnText, { color }]}>{label}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <Button label="Show answer" onPress={() => setShown(true)} />
      )}
    </View>
  );
}
