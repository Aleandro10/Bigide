import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Editor } from './components/Editor';
import { IOPanel } from './components/IOPanel';
import { StatusBar } from './components/StatusBar';
import { Sidebar } from './components/Sidebar';
import { SupportedLanguage, DEFAULT_TEMPLATES } from './constants';
import { executeCode, analyzeCode, explainCode } from './services/geminiService';
import { ExecutionState } from './types';

const App: React.FC = () => {
  const [language, setLanguage] = useState<SupportedLanguage>(SupportedLanguage.CPP);
  const [code, setCode] = useState<string>(DEFAULT_TEMPLATES[SupportedLanguage.CPP]);
  const [stdin, setStdin] = useState<string>('');
  const [stdout, setStdout] = useState<string>('Welcome to Big IDE. Ready to code.');
  const [status, setStatus] = useState<ExecutionState>('IDLE');
  
  // Cursor Position Tracking
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setLanguage(lang);
    setCode(DEFAULT_TEMPLATES[lang]);
  };

  const handleRun = useCallback(async () => {
    setStatus('RUNNING');
    setStdout('Compiling and executing...');
    
    try {
      const result = await executeCode(language, code, stdin);
      setStdout(result);
      setStatus('SUCCESS');
    } catch (error) {
      setStdout(error instanceof Error ? error.message : 'An unexpected error occurred');
      setStatus('ERROR');
    }
  }, [language, code, stdin]);

  const handleAiFix = useCallback(async () => {
    setStatus('ANALYZING');
    setStdout('AI Agent is reviewing your code...');

    try {
      const result = await analyzeCode(language, code);
      setStdout(`--- BIG IDE ANALYSIS ---\n\n${result}`);
      setStatus('SUCCESS');
    } catch (error) {
      setStdout(error instanceof Error ? error.message : 'AI Agent is currently unavailable.');
      setStatus('ERROR');
    }
  }, [language, code]);

  const handleExplain = useCallback(async () => {
    setStatus('ANALYZING');
    setStdout('AI Assistant is generating an explanation...');

    try {
      const result = await explainCode(language, code);
      setStdout(`--- CODE EXPLANATION ---\n\n${result}`);
      setStatus('SUCCESS');
    } catch (error) {
      setStdout(error instanceof Error ? error.message : 'AI Assistant is currently unavailable.');
      setStatus('ERROR');
    }
  }, [language, code]);

  const handleDownload = useCallback(() => {
    const extensionMap: Record<SupportedLanguage, string> = {
      [SupportedLanguage.CPP]: 'cpp',
      [SupportedLanguage.C]: 'c',
      [SupportedLanguage.PYTHON]: 'py',
      [SupportedLanguage.JAVASCRIPT]: 'js',
    };
    
    const blob = new Blob([code], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `main.${extensionMap[language]}`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }, [code, language]);

  return (
    <div className="flex flex-col h-screen bg-[#1e1e1e] text-[#cccccc] font-sans overflow-hidden">
      <Header 
        language={language}
        onLanguageChange={handleLanguageChange}
        onRun={handleRun}
        onAiFix={handleAiFix}
        onExplain={handleExplain}
        onDownload={handleDownload}
        isProcessing={status === 'RUNNING' || status === 'ANALYZING'}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Workspace */}
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#1e1e1e]">
            <Editor 
              code={code} 
              onChange={setCode} 
              language={language} 
              onCursorChange={(line, col) => setCursorPos({ line, col })}
            />
            <IOPanel 
              stdin={stdin} 
              onStdinChange={setStdin} 
              stdout={stdout} 
              onClearStdout={() => setStdout('')}
            />
        </main>
      </div>

      <StatusBar 
        status={status} 
        line={cursorPos.line} 
        col={cursorPos.col} 
        language={language}
      />
    </div>
  );
};

export default App;