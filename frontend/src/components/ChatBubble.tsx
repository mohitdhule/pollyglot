import type { Message } from "../models";

type ChatBubbleProps = {
  message: Message;
};

export const ChatBubble = ({ message }: ChatBubbleProps) => {
  const timeString = message.timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`chat-bubble-wrapper ${message.sender}`}>
      <div className="chat-bubble">{message.text}</div>
      <span className="chat-bubble-time">{timeString}</span>
    </div>
  );
};
