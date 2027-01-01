import { useTranslation } from 'react-i18next';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GreetingBubbles } from '@/components/greeting-bubbles';
import { LanguageSwitcher } from '@/components/language-switcher';
import { LocalizedDate } from '@/components/localized-date';
import { SpeakableText } from '@/components/speakable-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { FALLBACK_LANGUAGE, isLanguage } from '@/i18n/languages';

export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.language) ? i18n.language : FALLBACK_LANGUAGE;

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <GreetingBubbles language={language} />

          <View style={styles.intro}>
            <LocalizedDate language={language} />
            <SpeakableText language={language} type="subtitle" style={styles.centerText}>
              {t('home.title')}
            </SpeakableText>
            <SpeakableText
              language={language}
              themeColor="textSecondary"
              style={styles.centerText}>
              {t('home.subtitle')}
            </SpeakableText>
          </View>

          <LanguageSwitcher language={language} />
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
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    gap: Spacing.four,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.three,
    // The web tab bar floats over the top of the page.
    paddingTop: Platform.select({ web: 80, default: Spacing.three }),
  },
  intro: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  centerText: {
    textAlign: 'center',
  },
});
