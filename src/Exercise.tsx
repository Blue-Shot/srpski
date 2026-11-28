import {
  RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync,
  useAudioPlayer, useAudioRecorder, useAudioRecorderState,
} from 'expo-audio';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, Switch, Text, TextInput, View } from 'react-native';
import { shuffle, type Ex } from './lib/lessons';
import { check, norm, toCyr } from './lib/script';
import { say } from './lib/speech';
import { useStore } from './lib/store';
import { AudioButtons, Button, C, Sr, ui } from './ui';

type Props<K extends Ex['kind']> = {
  ex: Extract<Ex, { kind: K }>;
  onAnswer: (ok: boolean, answer: string, note?: string) => void;
  onNext: () => void;
};

export function Exercise({ ex, onAnswer, onNext }: { ex: Ex } & Omit<Props<Ex['kind']>, 'ex'>) {
  const p = { onAnswer, onNext };
  switch (ex.kind) {
    case 'note': return <Note text={ex.text} onNext={onNext} />;
    case 'letter': return <Letter ex={ex} {...p} />;
    case 'newWord': return <NewWord ex={ex} {...p} />;
    case 'choose': return <Choose ex={ex} {...p} />;
    case 'type': return <Type ex={ex} {...p} />;
    case 'gap': return <Gap ex={ex} {...p} />;
    case 'match': return <Match ex={ex} {...p} />;
    case 'tiles': return <Tiles ex={ex} {...p} />;
    case 'speak': return <Speak ex={ex} {...p} />;
    case 'dialogue': return <Dialogue ex={ex} {...p} />;
  }
}

// Notes: blank line = new paragraph, "# " = heading, "- " = bullet, {x} = Serbian.
export function Note({ text, onNext }: { text: string; onNext?: () => void }) {
  const s = useStore();
  const inline = (line: string) =>
    line.split(/\{([^}]*)\}/).map((part, i) =>
      i % 2 ? <Text key={i} style={{ fontWeight: '700', color: C.blue }}>{s.sr(part)}</Text> : part,
    );
  return (
    <View style={{ gap: 12 }}>
      {text.trim().split('\n').map((line, i) => {
        if (!line.trim()) return null;
        if (line.startsWith('# ')) return <Text key={i} style={ui.h2}>{inline(line.slice(2))}</Text>;
        if (line.startsWith('- ')) return <Text key={i} style={[ui.body, { paddingLeft: 10 }]}>• {inline(line.slice(2))}</Text>;
        return <Text key={i} style={ui.body}>{inline(line)}</Text>;
      })}
      {onNext && <Button label="Continue" onPress={onNext} />}
    </View>
  );
}

function Letter({ ex, onNext }: Props<'letter'>) {
  useEffect(() => { say(ex.exSr); }, [ex]);
  return (
    <View style={{ gap: 16, alignItems: 'center' }}>
      <Text style={ui.dim}>New letter</Text>
      <Text style={[ui.big, { fontSize: 72 }]}>{ex.cyr} {ex.cyr.toLowerCase()}</Text>
      <Text style={ui.h2}>Latin: {ex.lat}</Text>
      <Text style={[ui.body, { textAlign: 'center' }]}>{ex.hint}</Text>
      <View style={[ui.card, { alignSelf: 'stretch', alignItems: 'center' }]}>
        <Text style={ui.dim}>Example</Text>
        <Text style={ui.big}>{toCyr(ex.exSr)}</Text>
        <Text style={ui.dim}>{ex.exSr} = {ex.exEn}</Text>
        <AudioButtons text={ex.exSr} />
      </View>
      <Button label="Continue" onPress={onNext} style={{ alignSelf: 'stretch' }} />
    </View>
  );
}

function NewWord({ ex, onNext }: Props<'newWord'>) {
  useEffect(() => { say(ex.sr); }, [ex]);
  return (
    <View style={{ gap: 16, alignItems: 'center' }}>
      <Text style={ui.dim}>New word</Text>
      <Sr t={ex.sr} style={ui.big} />
      <Text style={ui.h2}>{ex.en}</Text>
      <AudioButtons text={ex.sr} />
      <Button label="Continue" onPress={onNext} style={{ alignSelf: 'stretch' }} />
    </View>
  );
}

function Choose({ ex, onAnswer }: Props<'choose'>) {
  const s = useStore();
  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => { if (ex.audio) say(ex.audio); }, [ex]);
  const show = (t: string, isSr: boolean, style: object) => (isSr ? <Sr t={t} style={style} /> : <Text style={style}>{t}</Text>);
  return (
    <View style={{ gap: 12 }}>
      <Text style={ui.dim}>{ex.q}</Text>
      {!!ex.prompt && show(ex.prompt, ex.promptSr, ui.big)}
      {ex.audio && <AudioButtons text={ex.audio} />}
      {ex.options.map((o) => {
        // After a pick: your pick turns green or red, and the right answer is always shown green.
        const right = picked !== null && o === ex.answer;
        const wrong = picked === o && o !== ex.answer;
        return (
          <Pressable key={o} disabled={picked !== null}
            style={({ pressed }) => [ui.option, pressed && { borderColor: C.blue },
              right && { borderColor: C.good, backgroundColor: C.goodBg }, wrong && { borderColor: C.red, backgroundColor: C.badBg }]}
            onPress={() => { setPicked(o); onAnswer(o === ex.answer, ex.optionsSr ? s.sr(ex.answer) : ex.answer); }}>
            {show(o, ex.optionsSr, ui.optionText)}
          </Pressable>
        );
      })}
    </View>
  );
}

const EXTRA = ['č', 'ć', 'đ', 'š', 'ž', 'dž'];

function Typing({ value, onChange, onSubmit }: { value: string; onChange: (v: string) => void; onSubmit: () => void }) {
  return (
    <View style={{ gap: 10 }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="Type in Serbian (Latin or Cyrillic)"
        placeholderTextColor={C.muted}
        style={{ backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 16, fontSize: 18, color: C.text }}
      />
      <View style={ui.row}>
        {EXTRA.map((ch) => (
          <Pressable key={ch} onPress={() => onChange(value + ch)} style={[ui.option, { paddingVertical: 8, paddingHorizontal: 14 }]}>
            <Text style={ui.optionText}>{ch}</Text>
          </Pressable>
        ))}
      </View>
      <Button label="Check" onPress={onSubmit} disabled={!value.trim()} />
    </View>
  );
}

function useCheck(answer: string, onAnswer: Props<'type'>['onAnswer']) {
  const s = useStore();
  return (input: string) => {
    const r = check(input, answer);
    onAnswer(r !== 'wrong', s.sr(answer), r === 'almost' ? 'Almost! Watch the letters č ć š ž đ.' : undefined);
  };
}

function Type({ ex, onAnswer }: Props<'type'>) {
  const [v, setV] = useState('');
  const submit = useCheck(ex.answer, onAnswer);
  useEffect(() => { if (ex.audio) say(ex.answer); }, [ex]);
  return (
    <View style={{ gap: 12 }}>
      <Text style={ui.dim}>{ex.audio ? 'Type what you hear' : 'Write this in Serbian'}</Text>
      {ex.audio ? <AudioButtons text={ex.answer} /> : <Text style={ui.big}>{ex.prompt}</Text>}
      <Typing value={v} onChange={setV} onSubmit={() => v.trim() && submit(v)} />
    </View>
  );
}

function Gap({ ex, onAnswer }: Props<'gap'>) {
  const s = useStore();
  const [v, setV] = useState('');
  const full = ex.before + ex.answer + ex.after;
  const submit = useCheck(ex.answer, (ok, _a, note) => onAnswer(ok, s.sr(full), note));
  return (
    <View style={{ gap: 12 }}>
      <Text style={ui.dim}>Fill in the missing part</Text>
      <Sr t={`${ex.before}____${ex.after}`} style={[ui.big, { fontSize: 26 }]} />
      <Text style={[ui.body, { textAlign: 'center' }]}>{ex.en}</Text>
      <Typing value={v} onChange={setV} onSubmit={() => v.trim() && submit(v)} />
    </View>
  );
}

function Match({ ex, onNext }: Props<'match'>) {
  const left = useMemo(() => shuffle(ex.pairs.map((p) => p[0])), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((p) => p[1])), [ex]);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [bad, setBad] = useState<string | null>(null);
  const doneRight = ex.pairs.filter((p) => done.includes(p[0])).map((p) => p[1]);

  const pickRight = (r: string) => {
    if (!sel) return;
    if (ex.pairs.some(([a, b]) => a === sel && b === r)) {
      const next = [...done, sel];
      setDone(next);
      if (next.length === ex.pairs.length) setTimeout(onNext, 300);
    } else {
      setBad(r);
      setTimeout(() => setBad(null), 500);
    }
    setSel(null);
  };

  const cell = (t: string, isLeft: boolean) => {
    const isDone = isLeft ? done.includes(t) : doneRight.includes(t);
    const border = isDone ? C.good : bad === t ? C.red : sel === t ? C.blue : C.line;
    return (
      <Pressable
        key={t}
        disabled={isDone}
        style={[ui.option, { borderColor: border, opacity: isDone ? 0.4 : 1 }]}
        onPress={() => {
          if (!isLeft) return pickRight(t);
          setSel(t);
          if (ex.leftSr) say(t);
        }}
      >
        {isLeft && ex.leftSr ? <Sr t={t} style={ui.optionText} /> : <Text style={ui.optionText}>{t}</Text>}
      </Pressable>
    );
  };

  return (
    <View style={{ gap: 12 }}>
      <Text style={ui.dim}>Tap the pairs that match</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1, gap: 10 }}>{left.map((t) => cell(t, true))}</View>
        <View style={{ flex: 1, gap: 10 }}>{right.map((t) => cell(t, false))}</View>
      </View>
    </View>
  );
}

function Tiles({ ex, onAnswer }: Props<'tiles'>) {
  const s = useStore();
  const tokens = useMemo(() => shuffle(ex.sr.split(' ')), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => { if (ex.listen) say(ex.sr); }, [ex]);
  const built = picked.map((i) => tokens[i]).join(' ');
  return (
    <View style={{ gap: 12 }}>
      <Text style={ui.dim}>{ex.listen ? 'Build what you hear' : 'Put the words in order'}</Text>
      {ex.listen ? <AudioButtons text={ex.sr} /> : <Text style={[ui.h2, { textAlign: 'center' }]}>{ex.en}</Text>}
      <View style={[ui.card, ui.row, { minHeight: 64 }]}>
        {picked.map((i) => (
          <Pressable key={i} onPress={() => setPicked(picked.filter((x) => x !== i))} style={[ui.option, { padding: 10 }]}>
            <Text style={ui.optionText}>{s.sr(tokens[i])}</Text>
          </Pressable>
        ))}
      </View>
      <View style={ui.row}>
        {tokens.map((t, i) => (
          <Pressable key={i} disabled={picked.includes(i)} onPress={() => setPicked([...picked, i])}
            style={[ui.option, { padding: 10, opacity: picked.includes(i) ? 0.2 : 1 }]}>
            <Text style={ui.optionText}>{s.sr(t)}</Text>
          </Pressable>
        ))}
      </View>
      <Button label="Check" disabled={picked.length !== tokens.length}
        onPress={() => onAnswer(norm(built) === norm(ex.sr), `${s.sr(ex.sr)}${ex.listen ? `\n${ex.en}` : ''}`)} />
    </View>
  );
}

function Speak({ ex, onNext }: Props<'speak'>) {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const rec = useAudioRecorderState(recorder);
  const player = useAudioPlayer(null);
  const [uri, setUri] = useState<string | null>(null);

  const playMine = (u = uri) => {
    if (!u) return;
    player.replace({ uri: u });
    player.play();
  };
  const toggle = async () => {
    if (rec.isRecording) {
      await recorder.stop();
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      setUri(recorder.uri);
      return;
    }
    const perm = await requestRecordingPermissionsAsync();
    if (!perm.granted) return Alert.alert('Microphone needed', 'Allow the microphone in Settings to record yourself.');
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
  };

  return (
    <View style={{ gap: 14 }}>
      <Text style={ui.dim}>Say it out loud</Text>
      <Sr t={ex.sr} style={[ui.big, { fontSize: 28 }]} />
      <Text style={[ui.body, { textAlign: 'center' }]}>{ex.en}</Text>
      <AudioButtons text={ex.sr} />
      <Button icon={rec.isRecording ? 'square' : 'mic'} label={rec.isRecording ? 'Stop recording' : 'Record yourself'} onPress={toggle}
        style={rec.isRecording ? { backgroundColor: C.red } : undefined} />
      {uri && !rec.isRecording && (
        <View style={[ui.row, { justifyContent: 'center' }]}>
          <Button kind="soft" icon="play" label="Play mine" onPress={() => playMine()} />
          <Button kind="soft" icon="repeat" label="Compare" onPress={() => say(ex.sr, false, () => playMine())} />
        </View>
      )}
      <Button label="Continue" onPress={onNext} kind="soft" />
    </View>
  );
}

export function Dialogue({ ex, onNext }: Omit<Props<'dialogue'>, 'onAnswer'>) {
  const s = useStore();
  const [english, setEnglish] = useState(false);
  const [slow, setSlow] = useState(false);
  const [playing, setPlaying] = useState(-1);

  const playFrom = (i: number) => {
    if (i >= ex.lines.length) return setPlaying(-1);
    setPlaying(i);
    say(ex.lines[i][1], slow, () => playFrom(i + 1));
  };

  return (
    <View style={{ gap: 12 }}>
      <Text style={ui.dim}>Listen to the dialogue. Tap a line to hear it again.</Text>
      <View style={ui.row}>
        <Button icon="play" label="Play all" onPress={() => playFrom(0)} />
        <View style={[ui.row, { alignItems: 'center' }]}>
          <Text style={ui.body}>Slow</Text><Switch value={slow} onValueChange={setSlow} trackColor={{ true: C.brand, false: C.card }} thumbColor={C.text} />
          <Text style={ui.body}>English</Text><Switch value={english} onValueChange={setEnglish} trackColor={{ true: C.brand, false: C.card }} thumbColor={C.text} />
        </View>
      </View>
      {ex.lines.map(([who, sr, en], i) => (
        <Pressable key={i} onPress={() => { setPlaying(i); say(sr, slow, () => setPlaying(-1)); }}
          style={[ui.card, playing === i && { borderColor: C.blue, borderWidth: 2 }]}>
          <Text style={[ui.dim, { fontWeight: '700' }]}>{s.sr(who)}</Text>
          <Sr t={sr} style={ui.optionText} />
          {english && <Text style={ui.dim}>{en}</Text>}
        </Pressable>
      ))}
      {onNext && <Button label="Continue" onPress={onNext} />}
    </View>
  );
}
