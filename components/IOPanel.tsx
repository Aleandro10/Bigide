import React from 'react';
import { Trash2 } from 'lucide-react';

interface IOPanelProps {
  stdin: string;
  onStdinChange: (value: string) => void;
  stdout: string;
  onClearStdout: () => void;
}

export const IOPanel: React.FC<IOPanelProps> = ({
  stdin,
  onStdinChange,
  stdout,
  onClearStdout,
}) => {
  return (
    <div className="w-full md:w-80 lg:w-96 flex flex-col bg-zinc-950 border-t md:border-t-0 md:border-l border-zinc-800 h-[40vh] md:h-auto">
      {/* Input Section */}
      <div className="h-1/3 min-h-[120px] border-b border-zinc-800 flex flex-col">
        <div className="bg-zinc-900 px-4 py-2 text-[10px] text-zinc-500 uppercase font-bold tracking-widest border-b border-zinc-800 flex items-center justify-between">
            <span>STDIN (Input)</span>
        </div>
        <textarea
          value={stdin}
          onChange={(e) => onStdinChange(e.target.value)}
          className="flex-1 bg-zinc-950 p-4 text-sm focus:outline-none resize-none text-zinc-400 font-mono placeholder-zinc-700"
          placeholder="Enter program input here..."
          spellCheck={false}
        />
      </div>

      {/* Output Section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-zinc-900 px-4 py-2 text-[10px] text-zinc-500 flex justify-between items-center uppercase font-bold tracking-widest border-b border-zinc-800">
          <span>STDOUT (Console)</span>
          <button 
            onClick={onClearStdout}
            className="hover:text-white transition-colors flex items-center gap-1 text-[10px]"
          >
            <Trash2 size={12} /> CLEAR
          </button>
        </div>
        <div className="flex-1 p-4 bg-[#0f0f0f] text-[#22c55e] font-mono text-sm overflow-y-auto whitespace-pre-wrap leading-relaxed shadow-inner">
          {stdout}
        </div>
      </div>
    </div>
  );
};