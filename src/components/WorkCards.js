import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

const markdownComponents = {
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-700 underline break-all"
    >
      {children}
    </a>
  ),
};

function getRandomHexColor() {
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += Math.floor(Math.random() * 16).toString(16);
  }
  return color;
}

function getContrastTextColor(hexBgColor) {
  if (!hexBgColor) return '#000000';
  const hex = hexBgColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

export default function WorkCards({ selectedCard, onSelectCard }) {
  const [modalSkillStyles, setModalSkillStyles] = useState({});

  useEffect(() => {
    if (selectedCard && selectedCard.languages) {
      const newStyles = {};
      selectedCard.languages.forEach(lang => {
        const bgColor = getRandomHexColor();
        newStyles[lang] = {
          backgroundColor: bgColor,
          color: getContrastTextColor(bgColor),
          opacity: 0.8,
        };
      });
      setModalSkillStyles(newStyles);
    }
  }, [selectedCard]);

  if (!selectedCard) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 px-4 py-8"
      onClick={() => onSelectCard(null)}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] p-6 sm:p-8 relative flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex-shrink-0">
          <button
            className="absolute top-3 right-3 sm:top-4 sm:right-4 text-2xl text-gray-500 hover:text-gray-800 z-10"
            onClick={() => onSelectCard(null)}
            aria-label="Close"
          >
            &times;
          </button>
          <h2 className="text-2xl sm:text-3xl font-bold mb-1 text-gray-800 text-center pr-8">{selectedCard.title}</h2>
          {selectedCard.duration && (
            <p className="text-xs text-gray-500 mb-4 text-center">{selectedCard.duration}</p>
          )}
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar-modal pr-2">
          {selectedCard.details1 && (
            <div className="mb-5 prose prose-sm max-w-none">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">Description</h3>
              <ReactMarkdown components={markdownComponents}>{selectedCard.details1}</ReactMarkdown>
            </div>
          )}

          {selectedCard.details2 && (
            <div className="prose prose-sm max-w-none mb-5">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">Key Details & Achievements</h3>
              <ReactMarkdown components={markdownComponents}>{selectedCard.details2}</ReactMarkdown>
            </div>
          )}

          {(selectedCard.languages && selectedCard.languages.length > 0) && (
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">Technologies & Skills</h3>
              <div className="flex flex-wrap gap-2">
                {selectedCard.languages.map((lang, i) => {
                  const style = modalSkillStyles[lang] || { backgroundColor: '#cccccc', color: '#000000' };
                  return (
                    <span
                      key={i}
                      className="flex items-center justify-center p-2 h-10 min-w-[80px] rounded-md text-sm font-semibold shadow-sm"
                      style={style}
                      title={lang}
                    >
                      {lang}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <style>
          {`
            .custom-scrollbar-modal::-webkit-scrollbar {
              height: 8px;
            }
            .custom-scrollbar-modal::-webkit-scrollbar-thumb {
              background: #e0e0e0;
              border-radius: 4px;
            }
            .custom-scrollbar-modal::-webkit-scrollbar-thumb:hover {
              background: #c0c0c0;
            }
            .custom-scrollbar-modal::-webkit-scrollbar-track {
              background: #f7f7f7;
              border-radius: 4px;
            }
            .custom-scrollbar-modal {
              scrollbar-width: thin;
              scrollbar-color: #e0e0e0 #f7f7f7;
            }
            .prose ul,
            [class*="prose"] ul {
              list-style-type: disc;
              padding-left: 1.5em;
            }
            .prose ul li::before,
            [class*="prose"] ul li::before {
                content: "";
                display: none;
            }
        `}
        </style>
      </div>
    </div>
  );
}
