import { SymbolView } from 'expo-symbols';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { GREETINGS, LANGUAGES, type Language } from '@/i18n/languages';
import { setLanguagePreference } from '@/i18n/preference';
import { speak } from '@/i18n/speech';

const ALL_LANGUAGES = Object.keys(LANGUAGES) as Language[];

type GreetingBubblesProps = {
  language: Language;
};

/**
 * The current language's greeting in a large speech bubble, with the others around it.
 * Each one says its greeting when touched; the small ones also switch the app to their language.
 */
export function GreetingBubbles({ language }: GreetingBubblesProps) {
  const { t } = useTranslation();
  const others = ALL_LANGUAGES.filter((other) => other !== language).slice(0, SLOTS.length);
  const current = GREETINGS[language];

  return (
    <View style={styles.container}>
      {others.map((other, index) => (
        <Pressable
          key={other}
          accessibilityRole="button"
          accessibilityLabel={LANGUAGES[other]}
          hitSlop={8}
          onPress={() => {
            setLanguagePreference(other);
            speak(GREETINGS[other].text, other);
          }}
          style={({ pressed }) => [styles.slot, SLOTS[index], pressed && styles.pressed]}>
          <View style={[styles.small, { backgroundColor: GREETINGS[other].color }]}>
            <Text accessibilityLanguage={other} style={styles.smallText}>
              {GREETINGS[other].text}
            </Text>
          </View>
        </Pressable>
      ))}

      <Animated.View key={language} entering={ZoomIn.duration(250)}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={current.text}
          accessibilityHint={t('speech.hint')}
          onPress={() => speak(current.text, language)}
          style={({ pressed }) => pressed && styles.pressed}>
          <View style={[styles.tail, { backgroundColor: current.color }]} />
          <View style={[styles.large, { backgroundColor: current.color }]}>
            <Text
              accessibilityLanguage={language}
              adjustsFontSizeToFit
              numberOfLines={1}
              style={styles.largeText}>
              {current.text}
            </Text>
            <SymbolView
              name={{ ios: 'speaker.wave.2.fill', android: 'volume_up', web: 'volume_up' }}
              size={18}
              tintColor="#ffffff"
              style={styles.speaker}
            />
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const SLOTS = [
  { top: 4, left: 8, transform: [{ rotate: '-8deg' }] },
  { top: 16, right: 8, transform: [{ rotate: '7deg' }] },
  { bottom: 4, right: 8, transform: [{ rotate: '-5deg' }] },
  { bottom: 0, left: 8, transform: [{ rotate: '6deg' }] },
] as const;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 340,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slot: {
    position: 'absolute',
  },
  small: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  smallText: {
    color: '#ffffff',
    fontSize: 17,
    lineHeight: 24,
    fontWeight: 600,
  },
  large: {
    paddingHorizontal: 32,
    paddingVertical: 20,
    borderRadius: 36,
    borderCurve: 'continuous',
  },
  largeText: {
    color: '#ffffff',
    fontSize: 44,
    lineHeight: 56,
    fontWeight: 700,
  },
  speaker: {
    position: 'absolute',
    right: 12,
    bottom: 12,
  },
  tail: {
    position: 'absolute',
    bottom: -8,
    left: 40,
    width: 28,
    height: 28,
    borderRadius: 6,
    transform: [{ rotate: '45deg' }],
  },
  pressed: {
    opacity: 0.7,
  },
});
