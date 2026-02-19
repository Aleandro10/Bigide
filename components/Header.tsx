import React from 'react';
import { SupportedLanguage } from '../constants';
import { Play, Sparkles, Download, Terminal, ChevronDown, BookOpen } from 'lucide-react';

interface HeaderProps {
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  onRun: () => void;
  onAiFix: () => void;
  onExplain: () => void;
  onDownload: () => void;
  isProcessing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  onRun,
  onAiFix,
  onExplain,
  onDownload,
  isProcessing
}) => {
  return (
    <header className="bg-[#252526] p-2 shadow-sm flex flex-wrap justify-between items-center border-b border-[#1e1e1e] gap-4 z-10 select-none">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 pl-2">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center font-bold text-white">
             B
          </div>
          <h1 className="text-sm font-semibold tracking-tight text-zinc-300 hidden sm:block">
            Big IDE
          </h1>
        </div>
        
        {/* Menu Bar Simulation */}
        <div className="hidden md:flex gap-4 text-xs text-[#cccccc]">
            <span className="hover:text-white cursor-pointer">File</span>
            <span className="hover:text-white cursor-pointer">Edit</span>
            <span className="hover:text-white cursor-pointer">Selection</span>
            <span className="hover:text-white cursor-pointer">View</span>
            <span className="hover:text-white cursor-pointer">Go</span>
            <span className="hover:text-white cursor-pointer">Run</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pr-2">
        <div className="relative group mr-2">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as SupportedLanguage)}
              className="appearance-none bg-[#3c3c3c] text-xs text-white pl-3 pr-8 py-1.5 rounded border border-[#454545] hover:border-[#555] focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              {Object.values(SupportedLanguage).map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400 pointer-events-none" />
        </div>

        <button
          onClick={onExplain}
          disabled={isProcessing}
          className="bg-[#3c3c3c] hover:bg-[#454545] text-white p-1.5 rounded border border-[#454545] transition-all"
          title="Explain Code"
        >
          <BookOpen size={14} />
        </button>

        <button
          onClick={onAiFix}
          disabled={isProcessing}
          className="bg-[#3c3c3c] hover:bg-[#454545] text-white p-1.5 rounded border border-[#454545] transition-all"
          title="AI Fix"
        >
          <Sparkles size={14} />
        </button>

         <div className="h-4 w-px bg-[#454545] mx-1"></div>

        <button
          onClick={onRun}
          disabled={isProcessing}
          className="bg-green-700 hover:bg-green-600 disabled:opacity-50 text-white px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center shadow-sm"
        >
          <Play size={10} className="mr-1.5 fill-current" />
          Run
        </button>
      </div>
    </header>
  );
};