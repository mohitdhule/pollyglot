import { useState } from "react";
import type { Language, Message } from "./models";
import { getWelcomeMessage, getInstructionMessage } from "./data";
import { Header } from "./components/Header";
import { LanguageSelection } from "./components/LanguageSelection";
import { ChatScreen } from "./components/ChatScreen";
import openaiInstance, { type TranslationResponse, type ApiError } from "./api";

const App = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(
    null
  );
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSelectLanguage = (language: Language) => {
    setSelectedLanguage(language);

    const welcomeMessage: Message = {
      id: crypto.randomUUID(),
      text: getWelcomeMessage(language),
      sender: "bot",
      timestamp: new Date(),
    };

    const instructionMessage: Message = {
      id: crypto.randomUUID(),
      text: getInstructionMessage(),
      sender: "bot",
      timestamp: new Date(),
    };

    setMessages([welcomeMessage, instructionMessage]);
  };

  const handleStartOver = () => {
    setSelectedLanguage(null);
    setMessages([]);
  };

  const handleSendMessage = async (text: string) => {
    if (!selectedLanguage) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const data: TranslationResponse = await openaiInstance.post("", {
        targetLanguage: selectedLanguage.name,
        userMessage: text,
      });

      const botMessage: Message = {
        id: crypto.randomUUID(),
        text: data.translation || "Translation failed. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error: any) {
      const err = error as ApiError;
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        text:
          err.error ||
          "Error: Could not connect to translation service. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <Header
          showBackButton={selectedLanguage !== null}
          onBack={handleStartOver}
          language={selectedLanguage}
        />

        <main className="main-content">
          {selectedLanguage ? (
            <ChatScreen
              language={selectedLanguage}
              messages={messages}
              onSendMessage={handleSendMessage}
            />
          ) : (
            <LanguageSelection onSelectLanguage={handleSelectLanguage} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
