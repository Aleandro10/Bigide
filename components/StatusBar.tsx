import React from 'react';
import { ExecutionState } from '../types';
import { XCircle, AlertTriangle, Radio, Check, Bell } from 'lucide-react';

interface StatusBarProps {
  status: ExecutionState;
  line?: number;
  col?: number;
  language?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ status, line = 1, col = 1, language = 'C++' }) => {
  const getStatusDisplay = () => {
    switch (status) {
      case 'RUNNING':
        return { color: 'bg-blue-700', text: 'Building...' };
      case 'ANALYZING':
        return { color: 'bg-amber-700', text: 'Analyzing...' };
      case 'SUCCESS':
        return { color: 'bg-[#007acc]', text: 'Ready' };
      case 'ERROR':
        return { color: 'bg-red-700', text: 'Error' };
      default:
        return { color: 'bg-[#007acc]', text: 'Ready' };
    }
  };

  const { color } = getStatusDisplay();

  return (
    <footer className={`${color} text-white px-2 py-0.5 text-[11px] flex justify-between items-center select-none h-6 font-sans`}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 hover:bg-white/10 px-1 rounded cursor-pointer">
            <GitBranchIcon />
            <span>main*</span>
        </div>
        <div className="flex items-center gap-1 hover:bg-white/10 px-1 rounded cursor-pointer">
            <XCircle size={12} /> 0
            <AlertTriangle size={12} /> 0
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hover:bg-white/10 px-1 rounded cursor-pointer flex items-center gap-1">
             <Radio size={12} className={status === 'RUNNING' ? 'animate-pulse' : ''} />
             {status === 'IDLE' ? 'Go Live' : status}
        </div>
        <div className="hover:bg-white/10 px-1 rounded cursor-pointer">
             Ln {line}, Col {col}
        </div>
        <div className="hover:bg-white/10 px-1 rounded cursor-pointer">
             UTF-8
        </div>
         <div className="hover:bg-white/10 px-1 rounded cursor-pointer">
             {language}
        </div>
        <div className="hover:bg-white/10 px-1 rounded cursor-pointer">
             <Bell size={12} />
        </div>
      </div>
    </footer>
  );
};

const GitBranchIcon = () => (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
        <path fillRule="evenodd" d="M10 13a1 1 0 100-2 1 1 0 000 2zm-4 0a1 1 0 100-2 1 1 0 000 2zm1-5a1 1 0 11-2 0 1 1 0 012 0zm3 1a1 1 0 100-2 1 1 0 000 2zm1-5a1 1 0 11-2 0 1 1 0 012 0zM2 5a1 1 0 100-2 1 1 0 000 2zm12 5a1 1 0 11-2 0 1 1 0 012 0zm-1 3a1 1 0 100-2 1 1 0 000 2z"/>
    </svg>
);
