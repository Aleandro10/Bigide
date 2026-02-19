import React, { useRef, useState, useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-javascript';
import { SupportedLanguage, LANGUAGE_KEYWORDS } from '../constants';

interface EditorProps {
  code: string;
  language: SupportedLanguage;
  onChange: (value: string) => void;
  onCursorChange?: (line: number, col: number) => void;
}

interface Coordinates {
  top: number;
  left: number;
}

export const Editor: React.FC<EditorProps> = ({ code, language, onChange, onCursorChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  
  // Autocomplete State
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [coords, setCoords] = useState<Coordinates>({ top: 0, left: 0 });
  const [currentWord, setCurrentWord] = useState('');

  // Map supported language to Prism language key
  const getPrismLang = () => {
    // Defensive check: Ensure Prism languages are loaded
    if (!Prism || !Prism.languages) return Prism?.languages?.clike || {};

    switch (language) {
      case SupportedLanguage.CPP: return Prism.languages.cpp || Prism.languages.clike;
      case SupportedLanguage.C: return Prism.languages.c || Prism.languages.clike;
      case SupportedLanguage.PYTHON: return Prism.languages.python || Prism.languages.clike;
      case SupportedLanguage.JAVASCRIPT: return Prism.languages.javascript || Prism.languages.clike;
      default: return Prism.languages.clike;
    }
  };

  const highlightCode = (code: string) => {
    const grammar = getPrismLang();
    if (!grammar) return code; // Fallback if grammar fails
    return Prism.highlight(code, grammar, language);
  };

  // Sync scroll between textarea and pre
  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.currentTarget.scrollTop;
      preRef.current.scrollLeft = e.currentTarget.scrollLeft;
    }
  };

  // Helper to extract word before cursor for autocomplete
  const getWordBeforeCursor = (text: string, cursorIndex: number) => {
    const textBefore = text.slice(0, cursorIndex);
    const match = textBefore.match(/([a-zA-Z_]\w*)$/);
    return match ? match[0] : '';
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value;
    onChange(newVal);

    const cursorIndex = e.target.selectionStart;
    
    // Update footer position status
    if (onCursorChange) {
        const lines = newVal.substr(0, cursorIndex).split("\n");
        const row = lines.length;
        const col = lines[lines.length - 1].length + 1;
        onCursorChange(row, col);
    }

    // Autocomplete Logic
    const word = getWordBeforeCursor(newVal, cursorIndex);
    setCurrentWord(word);

    if (word.length > 0) {
      const keywords = LANGUAGE_KEYWORDS[language] || [];
      const filtered = keywords.filter(k => k.startsWith(word) && k !== word).slice(0, 6);
      
      if (filtered.length > 0) {
        setSuggestions(filtered);
        setSuggestionIndex(0);
        
        // Calculate minimal coordinates for popup (rough approximation based on cursor index)
        const lines = newVal.substr(0, cursorIndex).split("\n");
        const lineCount = lines.length;
        const charCount = lines[lines.length - 1].length;
        
        // 1.5rem line height (24px), roughly 9px char width
        const top = (lineCount * 24) - e.target.scrollTop; 
        const left = (charCount * 9) + 48; // +48 for line numbers padding

        setCoords({ top, left });
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    } else {
      setShowSuggestions(false);
    }
  };

  const insertSuggestion = (suggestion: string) => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const cursorIndex = textarea.selectionStart;
    const textBeforeWord = code.slice(0, cursorIndex - currentWord.length);
    const textAfter = code.slice(cursorIndex);
    
    const newCode = textBeforeWord + suggestion + textAfter;
    onChange(newCode);
    setShowSuggestions(false);

    setTimeout(() => {
      textarea.focus();
      const newCursorPos = textBeforeWord.length + suggestion.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Autocomplete navigation
    if (showSuggestions) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSuggestionIndex(prev => (prev + 1) % suggestions.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSuggestionIndex(prev => (prev - 1 + suggestions.length) % suggestions.length);
        return;
      }
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        insertSuggestion(suggestions[suggestionIndex]);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowSuggestions(false);
        return;
      }
    }

    // Indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newValue = code.substring(0, start) + '    ' + code.substring(end);
      onChange(newValue);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      }, 0);
    }
  };

  const lineNumbers = code.split('\n').map((_, i) => i + 1);

  return (
    <div className="flex-1 relative bg-[#1e1e1e] overflow-hidden flex flex-col">
       {/* Tabs Header (Visual) */}
      <div className="flex bg-[#2d2d2d] h-9 overflow-x-auto">
        <div className="bg-[#1e1e1e] text-[#ffffff] px-4 flex items-center gap-2 text-sm border-t-2 border-blue-500 min-w-fit">
            <span className="text-blue-400 text-xs">{language}</span> main
            <span className="ml-2 hover:bg-[#333] rounded-full p-0.5 cursor-pointer">×</span>
        </div>
      </div>

      <div className="relative flex-1 font-mono text-sm group">
        
        {/* Line Numbers */}
        <div className="line-numbers pt-4 font-mono text-[13px] leading-6 select-none">
            {lineNumbers.map((num) => (
                <div key={num} className={num === 1 ? "text-white" : ""}>{num}</div>
            ))}
        </div>

        {/* Syntax Highlight Layer */}
        <pre 
            ref={preRef}
            className="editor-highlight pt-4 pl-12 font-mono text-[13px] leading-6 tab-4"
            aria-hidden="true"
        >
            <code 
                dangerouslySetInnerHTML={{ __html: highlightCode(code) + '<br />' }} 
            />
        </pre>

        {/* Typing Layer */}
        <textarea
            ref={textareaRef}
            value={code}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            className="editor-textarea pt-4 pl-12 font-mono text-[13px] leading-6 tab-4 text-transparent caret-white"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
        />

        {/* Suggestions Popup */}
        {showSuggestions && (
          <div 
            className="absolute z-50 bg-[#252526] text-[#cccccc] border border-[#454545] shadow-2xl rounded-sm overflow-hidden min-w-[200px] flex flex-col"
            style={{ 
              top: Math.min(coords.top, 500), 
              left: Math.min(coords.left, 600) 
            }}
          >
            {suggestions.map((suggestion, index) => (
              <div
                key={suggestion}
                onMouseDown={() => insertSuggestion(suggestion)}
                className={`px-2 py-1 text-xs font-mono flex items-center gap-2 cursor-pointer ${
                  index === suggestionIndex 
                    ? 'bg-[#04395e] text-white' 
                    : 'hover:bg-[#2a2d2e]'
                }`}
              >
                <span className="text-[10px] opacity-70 border border-zinc-500 px-1 rounded-sm">abc</span>
                {suggestion}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};