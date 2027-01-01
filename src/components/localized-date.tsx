import { useSyncExternalStore } from 'react';

import { SpeakableText } from './speakable-text';

import type { Language } from '@/i18n/languages';

const subscribe = () => () => {};

/** Today's date, written the way the given language writes it. */
export function LocalizedDate({ language }: { language: Language }) {
  // The server may be in another time zone, so the web version waits for the browser to fill this in.
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const date = isClient
    ? new Intl.DateTimeFormat(language, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(new Date())
    : ' ';

  return (
    <SpeakableText language={language} type="small" themeColor="textSecondary">
      {date}
    </SpeakableText>
  );
}
