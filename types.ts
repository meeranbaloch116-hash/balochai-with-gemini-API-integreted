
export interface Message {
  role: 'user' | 'model';
  text: string;
  isBalochi?: boolean;
}

export interface TranslationResult {
  english: string;
  balochi: string;
  romanization: string;
}

export interface CultureFact {
  title: string;
  description: string;
  category: 'History' | 'Food' | 'Poetry' | 'Tradition';
}

export type AppTab = 'home' | 'chat' | 'translate' | 'explore' | 'art' | 'grammar';
