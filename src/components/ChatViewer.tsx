import React, { useEffect, useRef } from 'react';
import './ChatViewer.css';

interface ChatMessage {
  id: number;
  username: string;
  highlighted: boolean;
}

interface ChatViewerProps {
  messages: ChatMessage[];
  onMessageClick: (username: string) => void;
  onAddMessage: () => void;
  inputValue: string;
  onInputChange: (value: string) => void;
}

function ChatViewer({
  messages,
  onMessageClick,
  onAddMessage,
  inputValue,
  onInputChange
}: ChatViewerProps) {
  const nameListEmojis = ['❤️', '💖', '💗', '💝', '💕'];
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onAddMessage();
    }
  };

  return (
    <div className="chat-viewer">
      <div className="names-list" ref={listRef}>
        {messages.length === 0 ? (
          <div className="empty-list">
            <p>No names yet</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={msg.id}
              className={`name-item ${msg.highlighted ? 'highlighted' : ''}`}
              onClick={() => onMessageClick(msg.username)}
            >
              <span className="heart-emoji">{nameListEmojis[index % nameListEmojis.length]}</span>
              <span className="name-text">{msg.username}</span>
            </div>
          ))
        )}
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          placeholder="Add name..."
          value={inputValue}
          onChange={e => onInputChange(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          className="chat-button"
          onClick={onAddMessage}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default ChatViewer;
