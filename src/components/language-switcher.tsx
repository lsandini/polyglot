import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

import { Spacing } from '@/constants/theme';
import { GREETINGS, LANGUAGES, type Language } from '@/i18n/languages';
import { setLanguagePreference } from '@/i18n/preference';

const OPTIONS = Object.keys(LANGUAGES) as Language[];

type LanguageSwitcherProps = {
  language: Language;
};

export function LanguageSwitcher({ language }: LanguageSwitcherProps) {
  const { t } = useTranslation();

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t('language.title')}
      style={styles.options}>
      {OPTIONS.map((option) => {
        const selected = option === language;
        const { color } = GREETINGS[option];
        return (
          <Pressable
            key={option}
            accessibilityRole="radio"
            aria-checked={selected}
            onPress={() => setLanguagePreference(option)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <ThemedView
              type="backgroundElement"
              style={[styles.option, selected && { borderColor: color }]}>
              <View style={[styles.radio, { borderColor: color }]}>
                {selected && <View style={[styles.radioDot, { backgroundColor: color }]} />}
              </View>
              <ThemedText style={styles.label}>{LANGUAGES[option]}</ThemedText>
            </ThemedView>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    alignSelf: 'stretch',
  },
  card: {
    flexBasis: '40%',
    flexGrow: 1,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderCurve: 'continuous',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {
    flexShrink: 1,
  },
  pressed: {
    opacity: 0.7,
  },
});
