import { useTranslation } from 'react-i18next';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SpeakableText } from '@/components/speakable-text';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PHRASES } from '@/constants/phrases';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { GREETINGS, LANGUAGES, type Language } from '@/i18n/languages';
import { speak } from '@/i18n/speech';

// TEMPORARY: ways to say "Ciao". Remove once one is chosen for the front page.
const CIAO_TESTS = [
  { text: 'Ciào', rate: 1 },
  { text: 'Ciào', rate: 1.15 },
  { text: 'Ciào', rate: 1.3 },
  { text: 'Ciào!', rate: 1.15 },
  { text: 'Ciào ciào!', rate: 1 },
  { text: 'Ciào ciào!', rate: 1.15 },
];

const ALL_LANGUAGES = Object.keys(LANGUAGES) as Language[];

export default function PhrasesScreen() {
  const { t } = useTranslation();

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.intro}>
            <ThemedText type="subtitle">{t('phrases.title')}</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.centerText}>
              {t('phrases.subtitle')}
            </ThemedText>
          </View>

          <ThemedView type="backgroundElement" style={styles.card}>
            {CIAO_TESTS.map(({ text, rate }, index) => (
              <View key={index} style={styles.row}>
                <ThemedText themeColor="textSecondary" style={styles.number}>
                  {index + 1}
                </ThemedText>
                <ThemedText accessibilityRole="button" onPress={() => speak(text, 'it', rate)}>
                  {text} (speed {rate})
                </ThemedText>
              </View>
            ))}
          </ThemedView>

          {PHRASES.map((phrase) => (
            <ThemedView key={phrase.id} type="backgroundElement" style={styles.card}>
              {ALL_LANGUAGES.map((language) => (
                <View key={language} style={styles.row}>
                  <View style={[styles.bar, { backgroundColor: GREETINGS[language].color }]} />
                  <View style={styles.text}>
                    <SpeakableText language={language}>{phrase[language]}</SpeakableText>
                  </View>
                </View>
              ))}
            </ThemedView>
          ))}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingBottom: BottomTabInset,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    // The web tab bar floats over the top of the page.
    paddingTop: Platform.select({ web: 96, default: Spacing.four }),
  },
  intro: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingBottom: Spacing.two,
  },
  centerText: {
    textAlign: 'center',
  },
  card: {
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.four,
    borderCurve: 'continuous',
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  number: {
    width: 20,
  },
  bar: {
    width: 4,
    borderRadius: 2,
  },
  text: {
    flex: 1,
    paddingVertical: Spacing.one,
  },
});
