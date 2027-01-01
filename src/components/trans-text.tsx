import type { ParseKeys } from 'i18next';
import { Trans, useTranslation } from 'react-i18next';

import { ThemedText } from './themed-text';

type TransTextProps = {
  i18nKey: ParseKeys;
  values?: Record<string, string>;
};

/** Small text whose translation can contain <code> and <bold> tags. */
export function TransText({ i18nKey, values }: TransTextProps) {
  // Passing `t` re-renders Trans on language change; the React Compiler would otherwise skip it.
  const { t } = useTranslation();

  return (
    <ThemedText type="small">
      <Trans
        t={t}
        i18nKey={i18nKey}
        values={values}
        components={{ code: <ThemedText type="code" />, bold: <ThemedText type="smallBold" /> }}
      />
    </ThemedText>
  );
}
