import * as Speech from 'expo-speech';
import { Alert, Platform } from 'react-native';

import i18n from './index';
import { LANGUAGES, type Language } from './languages';

const SPEECH_TAGS: Record<Language, string> = {
  en: 'en-US',
  it: 'it-IT',
  fr: 'fr-FR',
  ja: 'ja-JP',
  fi: 'fi-FI',
};

/** Words the iPhone voices mispronounce on their own, spelled so that they sound right. Never shown on screen. */
const IOS_RESPELLINGS: Partial<Record<Language, Record<string, string>>> = {
  // Without the accent, the Italian voice pauses in the middle: "Cia - o".
  it: { Ciao: 'Ciào' },
};

/**
 * Speaks only the given text, in its own language, interrupting anything already being spoken.
 * A `rate` of 1 is the normal speed.
 */
export async function speak(text: string, language: Language, rate = 1) {
  // Browsers only allow speech straight from a tap, so looking up voices is for the phone apps.
  const voices = Platform.OS === 'web' ? [] : await getVoices(language);
  if (!voices) {
    Alert.alert(i18n.t('speech.missingVoice', { language: LANGUAGES[language] }));
    return;
  }

  const voice = Platform.OS === 'ios' ? findBestIosVoice(voices, language) : undefined;
  if (__DEV__ && Platform.OS === 'ios') {
    console.log(`Speaking ${language} with ${voice ?? 'the default voice'}`);
  }

  const spokenText =
    (Platform.OS === 'ios' ? IOS_RESPELLINGS[language]?.[text] : undefined) ?? text;

  Speech.stop();
  Speech.speak(spokenText, {
    rate,
    // expo-speech on Android rejects region tags such as "it-IT" and silently uses the phone's default voice.
    language: Platform.OS === 'android' ? language : SPEECH_TAGS[language],
    voice,
    // Browsers also report an interrupted word as an error, which is expected here.
    onError:
      Platform.OS === 'web' ? undefined : (error) => console.warn('Could not speak', error),
  });
}

/**
 * The phone's voices for a language, or `null` if it has none: speaking anyway would use a voice for
 * another language. An empty list means the phone could not tell us, so speaking is worth a try.
 */
async function getVoices(language: Language) {
  try {
    const all = await Speech.getAvailableVoicesAsync();
    const matching = all.filter((voice) => voice.language.split(/[-_]/)[0] === language);
    return all.length > 0 && matching.length === 0 ? null : matching;
  } catch {
    return [];
  }
}

/**
 * The most natural voice the user has downloaded, if any. Without one, iOS picks its basic voice.
 * The quality is read from the identifier because expo-speech reports premium voices as "Default".
 */
function findBestIosVoice(voices: Speech.Voice[], language: Language) {
  const ids = voices
    .filter((voice) => voice.language === SPEECH_TAGS[language])
    .map((voice) => voice.identifier);
  return (
    ids.find((id) => id.includes('.premium.')) ?? ids.find((id) => id.includes('.enhanced.'))
  );
}
