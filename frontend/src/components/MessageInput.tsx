import { useState } from "react";
import type { FormEvent } from "react";

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="send-icon-svg">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

type MessageInputProps = {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
};

export const MessageInput = ({
  onSendMessage,
  disabled,
}: MessageInputProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    onSendMessage(trimmedValue);
    setInputValue("");
  };

  return (
    <form className="message-input-container" onSubmit={handleSubmit}>
      <input
        type="text"
        className="message-input"
        placeholder="Type in English..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={disabled}
        autoComplete="off"
        maxLength={500}
      />
      <button type="submit" className="send-button" aria-label="Send message">
        <SendIcon />
      </button>
    </form>
  );
};
