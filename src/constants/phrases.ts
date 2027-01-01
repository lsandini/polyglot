import type { Language } from '@/i18n/languages';

type Phrase = { id: string } & Record<Language, string>;

/** Shown in every language at once, so these live here rather than in the interface translations. */
export const PHRASES: Phrase[] = [
  {
    id: 'greeting',
    en: 'Good morning, how are you?',
    it: 'Buongiorno, come sta?',
    fr: 'Bonjour, comment allez-vous ?',
    ja: 'おはようございます。お元気ですか？',
    fi: 'Hyvää huomenta, mitä kuuluu?',
  },
  {
    id: 'meeting',
    en: 'Nice to meet you, my name is Anna.',
    it: 'Piacere di conoscerla, mi chiamo Anna.',
    fr: "Enchantée, je m'appelle Anna.",
    ja: 'はじめまして、アンナと申します。',
    fi: 'Hauska tavata, nimeni on Anna.',
  },
  {
    id: 'coffee',
    en: 'I would like a coffee, please.',
    it: 'Vorrei un caffè, per favore.',
    fr: "Je voudrais un café, s'il vous plaît.",
    ja: 'コーヒーを一つお願いします。',
    fi: 'Saisinko kahvin, kiitos.',
  },
  {
    id: 'station',
    en: 'Excuse me, where is the train station?',
    it: "Scusi, dov'è la stazione?",
    fr: 'Excusez-moi, où est la gare ?',
    ja: 'すみません、駅はどこですか？',
    fi: 'Anteeksi, missä on rautatieasema?',
  },
];
