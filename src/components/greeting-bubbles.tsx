import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { GREETINGS, LANGUAGES, type Language } from '@/i18n/languages';
import { setLanguagePreference } from '@/i18n/preference';

const ALL_LANGUAGES = Object.keys(LANGUAGES) as Language[];

type GreetingBubblesProps = {
  language: Language;
};

/** The current language's greeting in a large speech bubble, with the others around it. Tap one to switch. */
export function GreetingBubbles({ language }: GreetingBubblesProps) {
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
          onPress={() => setLanguagePreference(other)}
          style={({ pressed }) => [styles.slot, SLOTS[index], pressed && styles.pressed]}>
          <View style={[styles.small, { backgroundColor: GREETINGS[other].color }]}>
            <Text accessibilityLanguage={other} style={styles.smallText}>
              {GREETINGS[other].text}
            </Text>
          </View>
        </Pressable>
      ))}

      <Animated.View key={language} entering={ZoomIn.duration(250)}>
        <View style={[styles.tail, { backgroundColor: current.color }]} />
        <View style={[styles.large, { backgroundColor: current.color }]}>
          <Text
            accessibilityLanguage={language}
            adjustsFontSizeToFit
            numberOfLines={1}
            style={styles.largeText}>
            {current.text}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const SLOTS = [
  { top: 4, left: 8, transform: [{ rotate: '-8deg' }] },
  { top: 16, right: 8, transform: [{ rotate: '7deg' }] },
  { bottom: 4, right: 28, transform: [{ rotate: '-5deg' }] },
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
