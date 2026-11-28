import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import { toCyr } from './script';

type Voice = { id: string; lang: string; name: string } | null;
let found: Promise<Voice> | null = null;
let voice: Voice = null;

const web = Platform.OS === 'web';
let webVoice: SpeechSynthesisVoice | null = null;

// iPhone Safari stays silent until speech is started inside a tap. The first tap anywhere unlocks it,
// so words can then play by themselves when an exercise opens.
if (web && typeof document !== 'undefined') {
  document.addEventListener('click', () => speechSynthesis.speak(new SpeechSynthesisUtterance('')), { once: true, capture: true });
}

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

export function say(latin: string, slow = false, onDone?: () => void) {
  if (!voice) void findVoice();
  const text = voice?.lang.toLowerCase().startsWith('sr') ? toCyr(latin) : latin;
  if (web) {
    // Speak right away with no await, so Safari still counts it as part of the tap.
    // Safari can drop a speak() that comes straight after cancel(), so only cancel when something is playing.
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang ?? 'sr-RS';
    u.voice = webVoice;
    u.rate = slow ? 0.6 : 0.95;
    if (onDone) u.onend = onDone;
    speechSynthesis.speak(u);
    return;
  }
  Speech.stop();
  Speech.speak(text, { language: voice?.lang ?? 'sr-RS', voice: voice?.id, rate: slow ? 0.6 : 0.95, onDone });
}

export const stopSpeech = () => Speech.stop();
