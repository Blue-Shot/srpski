import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import { toCyr } from './script';

type Voice = { id: string; lang: string; name: string } | null;
let found: Promise<Voice> | null = null;
let voice: Voice = null;

const web = Platform.OS === 'web';
let webVoice: SpeechSynthesisVoice | null = null;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
let current: SpeechSynthesisUtterance | null = null; // held so Safari can't throw it away mid-sentence

// Serbian voice first; Croatian and Bosnian sound almost the same and read the Latin text.
export function findVoice(): Promise<Voice> {
  found ??= Speech.getAvailableVoicesAsync()
    .then((voices) => {
      const pick = (p: string) => voices.find((v) => v.language.toLowerCase().startsWith(p));
      const v = pick('sr') ?? pick('hr') ?? pick('bs');
      if (!v) found = null; // voices can load late (web), so try again next time
      voice = v ? { id: v.identifier, lang: v.language, name: v.name } : null;
      if (web) webVoice = speechSynthesis.getVoices().find((x) => x.voiceURI === v?.identifier) ?? null;
      return voice;
    })
    .catch(() => null);
  return found;
}

// Speaks right away with no await, so iPhone Safari still counts it as part of the tap.
function speakWeb(text: string, slow: boolean) {
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice?.lang ?? 'sr-RS';
  u.voice = webVoice;
  u.rate = slow ? 0.6 : 0.95;
  current = u;
  speechSynthesis.speak(u);
  return u;
}

export function say(latin: string, slow = false, onDone?: () => void) {
  if (!voice) void findVoice();
  const text = voice?.lang.toLowerCase().startsWith('sr') ? toCyr(latin) : latin;
  if (web) {
    const u = speakWeb(text, slow);
    if (onDone) u.onend = onDone;
    return;
  }
  Speech.stop();
  Speech.speak(text, { language: voice?.lang ?? 'sr-RS', voice: voice?.id, rate: slow ? 0.6 : 0.95, onDone });
}

// Plays one word and reports what the browser did, so a silent phone shows why.
export function testVoice(report: (msg: string) => void) {
  if (!web) {
    say('zdravo');
    return report('Playing "zdravo"…');
  }
  const info = `${speechSynthesis.getVoices().length} voices, using ${webVoice ? `${webVoice.name} (${webVoice.lang})` : 'the default voice'}`;
  const u = speakWeb('zdravo', false);
  let started = false;
  u.onstart = () => { started = true; report(`Speaking… ${info}`); };
  u.onend = () => report(`Done. If you heard nothing, check the volume. ${info}`);
  u.onerror = (e) => report(`Error: ${e.error}. ${info}`);
  report(`Starting… ${info}`);
  setTimeout(() => {
    if (!started) report(`Speech never started (speaking: ${speechSynthesis.speaking}, pending: ${speechSynthesis.pending}). ${info}`);
  }, 3000);
}

export const stopSpeech = () => (web ? speechSynthesis.cancel() : Speech.stop());
