export interface Language {
  id: string;
  name: string;
  flag: string;
  code: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export type Screen = 'language-selection' | 'chat';
