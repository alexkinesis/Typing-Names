import React, { useState, useEffect } from 'react';
import './NameDisplay.css';

interface NameDisplayProps {
  name: string;
  emojis: string[];
  onClear: () => void;
}

interface AnimatingEmoji {
  id: number;
  emoji: string;
  x: number;
  y: number;
}

function NameDisplay({ name, emojis }: NameDisplayProps) {
  const [displayedName, setDisplayedName] = useState('');
  const [animatingEmojis, setAnimatingEmojis] = useState<AnimatingEmoji[]>([]);
  const [inputValue, setInputValue] = useState('');

  const typeOutName = (nameToType: string) => {
    setDisplayedName('');
    setAnimatingEmojis([]);
    
    let index = 0;
    const interval = setInterval(() => {
      if (index <= nameToType.length) {
        setDisplayedName(nameToType.slice(0, index));
        
        // Add a new emoji every character
        if (index > 0 && index <= nameToType.length) {
          const newEmoji: AnimatingEmoji = {
            id: Date.now() + Math.random(),
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            x: Math.random() * 40 - 20,
            y: 0
          };
          setAnimatingEmojis(prev => [...prev, newEmoji]);
        }
        
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
  };

  useEffect(() => {
    const emojiInterval = setInterval(() => {
      // Just to keep the effect running
    }, 500);

    return () => clearInterval(emojiInterval);
  }, [emojis]);

  // Remove emojis after animation completes
  useEffect(() => {
    if (animatingEmojis.length === 0) return;

    const timer = setTimeout(() => {
      setAnimatingEmojis(prev => prev.slice(1));
    }, 2000);

    return () => clearTimeout(timer);
  }, [animatingEmojis]);

  return (
    <div className="name-display-container">
      <div className="name-display-header">
        <h2>🎯 Currently Typing</h2>
      </div>

      <div className="name-display">
        {displayedName || name ? (
          <div className="name-content-wrapper">
            <div className="name-content">
              <h1 className="display-name">{displayedName}</h1>
              <div className="animated-emojis-container">
                {animatingEmojis.map((animEmoji) => (
                  <div
                    key={animEmoji.id}
                    className="animated-emoji"
                    style={{
                      '--x-offset': `${animEmoji.x}px`,
                    } as React.CSSProperties}
                  >
                    {animEmoji.emoji}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="empty-display">
            <div className="idle-emoji">✨</div>
          </div>
        )}
      </div>

      <div className="name-input-container">
        <input
          type="text"
          className="name-input"
          placeholder="Type name..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && inputValue.trim()) {
              typeOutName(inputValue.trim());
              setInputValue('');
            }
          }}
        />
      </div>
    </div>
  );
}

export default NameDisplay;
