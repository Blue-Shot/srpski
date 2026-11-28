import * as Speech from 'expo-speech';
import { toCyr } from './script';

type Voice = { id: string; lang: string; name: string } | null;
let found: Promise<Voice> | null = null;

// Serbian voice first; Croatian and Bosnian sound almost the same and read the Latin text.
export function findVoice(): Promise<Voice> {
  found ??= Speech.getAvailableVoicesAsync()
    .then((voices) => {
      const pick = (p: string) => voices.find((v) => v.language.toLowerCase().startsWith(p));
      const v = pick('sr') ?? pick('hr') ?? pick('bs');
      if (!v) found = null; // voices can load late (web), so try again next time
      return v ? { id: v.identifier, lang: v.language, name: v.name } : null;
    })
    .catch(() => null);
  return found;
}

export async function say(latin: string, slow = false, onDone?: () => void) {
  const v = await findVoice();
  Speech.stop();
  Speech.speak(v?.lang.toLowerCase().startsWith('sr') ? toCyr(latin) : latin, {
    language: v?.lang ?? 'sr-RS',
    voice: v?.id,
    rate: slow ? 0.6 : 0.95,
    onDone,
  });
}

export const stopSpeech = () => Speech.stop();
