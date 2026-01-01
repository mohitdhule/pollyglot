import { useRef, useEffect } from "react";
import type { Language, Message } from "../models";
import { ChatBubble } from "./ChatBubble";
import { MessageInput } from "./MessageInput";

type ChatScreenProps = {
  language: Language;
  messages: Message[];
  onSendMessage: (text: string) => void;
};

const FlagIcon = ({ code, name }: { code: string; name: string }) => (
  <img
    src={`/flags/${code}.svg`}
    alt={`${name} flag`}
    className="chat-flag-img"
    loading="lazy"
  />
);

export const ChatScreen = ({
  language,
  messages,
  onSendMessage,
}: ChatScreenProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-screen">
      <div className="chat-tutor-banner">
        <FlagIcon code={language.code} name={language.name} />
        <span>{language.name} Tutor • Translating from English</span>
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSendMessage={onSendMessage} />
    </div>
  );
};
