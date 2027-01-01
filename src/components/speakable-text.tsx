import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText, type ThemedTextProps } from './themed-text';

import type { Language } from '@/i18n/languages';
import { speak } from '@/i18n/speech';

type SpeakableTextProps = Omit<ThemedTextProps, 'children'> & {
  children: string;
  /** The language the text is written in. */
  language: Language;
};

/** Text that is read aloud in its own language when touched. */
export function SpeakableText({ children, language, ...textProps }: SpeakableTextProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={t('speech.hint')}
      onPress={() => speak(children, language)}
      style={({ pressed }) => pressed && styles.pressed}>
      <ThemedText accessibilityLanguage={language} {...textProps}>
        {children}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.5,
  },
});
