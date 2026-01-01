import type { Language } from "./models";

export const languages: Language[] = [
  { id: "de", name: "German", flag: "🇩🇪", code: "de" },
  { id: "es", name: "Spanish", flag: "🇪🇸", code: "es" },
  { id: "ja", name: "Japanese", flag: "🇯🇵", code: "ja" },
  { id: "zh", name: "Chinese", flag: "🇨🇳", code: "zh" },
  { id: "fr", name: "French", flag: "🇫🇷", code: "fr" },
  { id: "ko", name: "Korean", flag: "🇰🇷", code: "ko" },
  { id: "hi", name: "Hindi", flag: "🇮🇳", code: "hi" },
  { id: "mr", name: "Marathi", flag: "🇮🇳", code: "mr" },
  { id: "ru", name: "Russian", flag: "🇷🇺", code: "ru" },
  { id: "pt", name: "Portuguese", flag: "🇵🇹", code: "pt" },
  { id: "it", name: "Italian", flag: "🇮🇹", code: "it" },
  { id: "ar", name: "Arabic", flag: "🇸🇦", code: "ar" },
  { id: "bn", name: "Bengali", flag: "🇧🇩", code: "bn" },
  { id: "tr", name: "Turkish", flag: "🇹🇷", code: "tr" },
  { id: "vi", name: "Vietnamese", flag: "🇻🇳", code: "vi" },
  { id: "th", name: "Thai", flag: "🇹🇭", code: "th" },
];

export const getWelcomeMessage = (language: Language): string => {
  const welcomes: Record<string, string> = {
    de: "Willkommen! Ich bin dein Deutsch-Tutor. 🇩🇪",
    es: "¡Bienvenido! Soy tu tutor de español. 🇪🇸",
    ja: "ようこそ！私はあなたの日本語チューターです。🇯🇵",
    zh: "欢迎！我是你的中文导师。🇨🇳",
    fr: "Bienvenue ! Je suis votre tuteur de français. 🇫🇷",
    ko: "환영합니다! 저는 당신의 한국어 튜터입니다. 🇰🇷",
    hi: "स्वागत है! मैं आपका हिंदी ट्यूटर हूँ। 🇮🇳",
    mr: "स्वागत आहे! मी तुमचा मराठी शिक्षक आहे। 🇮🇳",
    ru: "Добро пожаловать! Я ваш русский репетитор. 🇷🇺",
    pt: "Bem-vindo! Sou seu tutor de português. 🇵🇹",
    it: "Benvenuto! Sono il tuo tutor di italiano. 🇮🇹",
    ar: "أهلا بك! أنا مدرسك للغة العربية. 🇸🇦",
    bn: "স্বাগতম! আমি আপনার বাংলা টিউটর। 🇧🇩",
    tr: "Hoş geldiniz! Ben Türkçe öğretmeninizim. 🇹🇷",
    vi: "Chào mừng! Tôi là gia sư tiếng Việt của bạn. 🇻🇳",
    th: "ยินดีต้อนรับ! ฉันเป็นผู้สอนภาษาไทยของคุณ 🇹🇭",
  };

  return welcomes[language.code] || `Welcome! I'm your ${language.name} tutor.`;
};

export const getInstructionMessage = (): string => {
  return "Type a message in English and I'll translate it for you using AI! This service provides real-time translations powered by OpenAI.";
};
