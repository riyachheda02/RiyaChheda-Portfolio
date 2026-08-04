import React, { useState, useEffect, useRef } from 'react';
import './ThemeSwitcher.css';

const colorThemes = [
  { value: '#3f00ff', label: 'Classic Blue' },
  { value: '#ec8282', label: 'Acid Green' },
  { value: '#ffb300', label: 'Warm Gold' },
  { value: '#830c2d', label: 'Velvet Red' },
];

function ThemeSwitcher({ activeColor, onColorSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close the switcher when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggle = (e) => {
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  const handleThemeClick = (color, e) => {
    e.stopPropagation();
    onColorSelect(color, e);
  };

  return (
    <div 
      className="theme-switcher-container" 
      ref={containerRef}
    >
      <div className={`theme-switcher-button ${isOpen ? 'is-open' : ''}`}>
        {/* Trigger Dot */}
        <button 
          className="theme-trigger-dot"
          onClick={handleToggle}
          aria-label="Toggle Theme Picker"
          style={{ backgroundColor: activeColor }}
        >
          <svg viewBox="0 0 24 24" className="palette-icon">
            <path 
              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.03345 19.1749 5.099 19.4293 5.0253 19.664C4.85321 20.2119 4.75972 20.7952 4.75972 21.4C4.75972 21.7314 5.02835 22 5.35972 22H12Z" 
              fill="none" 
              stroke="#ffffff" 
              strokeWidth="2"
            />
            <circle cx="7.5" cy="10.5" r="1.5" fill="#ffffff" />
            <circle cx="11.5" cy="7.5" r="1.5" fill="#ffffff" />
            <circle cx="16.5" cy="9.5" r="1.5" fill="#ffffff" />
            <circle cx="15.5" cy="14.5" r="1.5" fill="#ffffff" />
          </svg>
        </button>

        {/* Options */}
        <div className="theme-options">
          {colorThemes.map((theme) => (
            <button
              key={theme.value}
              className={`theme-option-btn ${activeColor === theme.value ? 'is-active' : ''}`}
              style={{ 
                backgroundColor: theme.value,
                '--hover-shadow-color': theme.value 
              }}
              onClick={(e) => handleThemeClick(theme.value, e)}
              data-label={theme.label}
              aria-label={`Switch theme to ${theme.label}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ThemeSwitcher;
