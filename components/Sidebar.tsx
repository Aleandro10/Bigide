import React from 'react';
import { Files, Search, GitGraph, Box, Settings, UserCircle } from 'lucide-react';

export const Sidebar: React.FC = () => {
  return (
    <div className="flex h-full">
      {/* Activity Bar */}
      <div className="w-12 bg-[#333333] flex flex-col items-center py-2 text-[#858585] justify-between z-20">
        <div className="flex flex-col gap-6">
            <div className="cursor-pointer text-white border-l-2 border-white pl-3 -ml-3 py-1"><Files size={24} strokeWidth={1.5} /></div>
            <div className="cursor-pointer hover:text-white transition-colors"><Search size={24} strokeWidth={1.5} /></div>
            <div className="cursor-pointer hover:text-white transition-colors"><GitGraph size={24} strokeWidth={1.5} /></div>
            <div className="cursor-pointer hover:text-white transition-colors"><Box size={24} strokeWidth={1.5} /></div>
        </div>
        <div className="flex flex-col gap-6 mb-2">
            <div className="cursor-pointer hover:text-white transition-colors"><UserCircle size={24} strokeWidth={1.5} /></div>
            <div className="cursor-pointer hover:text-white transition-colors"><Settings size={24} strokeWidth={1.5} /></div>
        </div>
      </div>

      {/* Side Bar (Explorer) */}
      <div className="w-60 bg-[#252526] flex flex-col border-r border-[#1e1e1e] hidden md:flex">
        <div className="p-3 text-xs font-bold text-[#bbbbbb] uppercase tracking-wider flex justify-between">
            <span>Explorer</span>
            <span>...</span>
        </div>
        
        {/* Fake File Tree */}
        <div className="mt-1">
            <div className="px-4 py-1 flex items-center gap-1 text-sm font-bold text-white bg-[#37373d] cursor-pointer">
                <span className="text-[10px]">▼</span> BIG-IDE-PROJECT
            </div>
            <div className="flex flex-col mt-1">
                <div className="px-8 py-1 text-sm text-[#cccccc] hover:bg-[#2a2d2e] cursor-pointer flex items-center gap-2">
                    <span className="text-yellow-400 text-xs">{}</span> .vscode
                </div>
                <div className="px-8 py-1 text-sm text-[#cccccc] hover:bg-[#2a2d2e] cursor-pointer flex items-center gap-2">
                   <span className="text-blue-400 text-xs">src</span> src
                </div>
                <div className="px-8 py-1 text-sm text-white bg-[#37373d] border-l-2 border-blue-500 cursor-pointer flex items-center gap-2">
                   <span className="text-blue-300 text-xs">C++</span> main.cpp
                </div>
                <div className="px-8 py-1 text-sm text-[#cccccc] hover:bg-[#2a2d2e] cursor-pointer flex items-center gap-2">
                   <span className="text-yellow-300 text-xs">JS</span> utils.js
                </div>
                 <div className="px-8 py-1 text-sm text-[#cccccc] hover:bg-[#2a2d2e] cursor-pointer flex items-center gap-2">
                   <span className="text-gray-400 text-xs">GIT</span> .gitignore
                </div>
                 <div className="px-8 py-1 text-sm text-[#cccccc] hover:bg-[#2a2d2e] cursor-pointer flex items-center gap-2">
                   <span className="text-green-400 text-xs">{}</span> package.json
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};