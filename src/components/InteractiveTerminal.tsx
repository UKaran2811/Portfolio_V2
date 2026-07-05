import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Play, Cpu, Sparkles } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export const InteractiveTerminal: React.FC = () => {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'System boot successful. Cognitive core initialized.', type: 'success' },
    { text: 'Type "help" or click presets below to fetch candidate credentials.', type: 'output' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const presets = [
    { label: 'help', cmd: 'help' },
    { label: 'about', cmd: 'about' },
    { label: 'skills', cmd: 'skills' },
    { label: 'projects', cmd: 'projects' },
    { label: 'academics', cmd: 'academics' },
    { label: 'contact', cmd: 'contact' },
  ];

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { text: `visitor@karan-core:~$ ${cmdText}`, type: 'input' as const }];

    let response: TerminalLine[] = [];

    switch (trimmed) {
      case 'help':
        response = [
          { text: 'Available commands:', type: 'success' },
          { text: '  about      - Display full personal profile and targeting criteria', type: 'output' },
          { text: '  skills     - Print full technology stack and ML specializations', type: 'output' },
          { text: '  projects   - Output structural summaries of selected engineering items', type: 'output' },
          { text: '  academics  - Query enrollment ID, CGPA standing, and schools', type: 'output' },
          { text: '  contact    - Retrieve active email, phone, and social access links', type: 'output' },
          { text: '  clear      - Reset terminal printout buffer', type: 'output' },
        ];
        break;
      case 'about':
        response = [
          { text: 'Candidate Record: Karan Uchadiya', type: 'success' },
          { text: '---------------------------------------------------------', type: 'output' },
          { text: 'Current Status: AI & Machine Learning Intern @ MicraSquare', type: 'output' },
          { text: 'Academics: B.Tech in Computer Science & Design (2023 - 2027)', type: 'output' },
          { text: 'Role Target: AI/ML & Backend Systems Engineer', type: 'output' },
          { text: 'Target Window: Placement starting mid-2026', type: 'output' },
          { text: 'Focus: Building containerized ML pipelines, RAG frameworks, and FastAPI backends.', type: 'output' },
        ];
        break;
      case 'skills':
        response = [
          { text: 'Primary Tech Stack:', type: 'success' },
          { text: '  Languages: Python 3.x (Object-Oriented, Data Structures, Algorithms)', type: 'output' },
          { text: '  AI/ML: Scikit-learn, NumPy, Pandas, Feature Engineering, Neural Nets', type: 'output' },
          { text: '  Generative AI: RAG pipelines, LLMs, Vector Stores (Supabase, MongoDB)', type: 'output' },
          { text: '  Web/API: FastAPI, Flask, REST APIs, Node.js, Express', type: 'output' },
          { text: '  Databases: SQL (PostgreSQL), MongoDB', type: 'output' },
          { text: '  Tools: Git, GitHub, Linux, Render, Vercel, VS Code', type: 'output' },
        ];
        break;
      case 'projects':
        response = [
          { text: 'Selected Projects:', type: 'success' },
          { text: '  1. SeatSense AI: Indian Railways vacant seat recommendation system (FastAPI, Python). Deployed live on Vercel/Render.', type: 'output' },
          { text: '  2. Food Ingredient Analyser: RAG pipeline to decode misleading ingredient packages using nutrition documentation.', type: 'output' },
          { text: '  3. PauseRoom: Privacy-first digital reflection space with style-matching adaptive AI companion.', type: 'output' },
          { text: '  4. EventFlow: Full-stack SaaS college festival ticketing and coordination engine.', type: 'output' },
          { text: '  5. Pixex.me: Co-founded production studio delivering high-speed web apps.', type: 'output' },
        ];
        break;
      case 'academics':
        response = [
          { text: 'Academic Credentials:', type: 'success' },
          { text: '  Institution: A.D. Patel Institute of Technology, CVM University', type: 'output' },
          { text: '  Standing: 8.93 / 10 CGPA (B.Tech CSD, Enroll No: 12302130601073)', type: 'output' },
          { text: '  Class 12: 80.41 Percentile Rank (Science stream)', type: 'output' },
          { text: '  Class 10: 94.15 Percentile Rank', type: 'output' },
          { text: '  Competitive: JEE Mains 97.8 Percentile | STEM Quiz AIR 23 | Eureka Jr 1st', type: 'output' },
        ];
        break;
      case 'contact':
        response = [
          { text: 'Direct Sync Lines:', type: 'success' },
          { text: '  Email:    karanuchadiya2811@gmail.com', type: 'output' },
          { text: '  Phone:    +91 90331 65333', type: 'output' },
          { text: '  LinkedIn: linkedin.com/in/karan-uchadiya', type: 'output' },
          { text: '  GitHub:   github.com/UKaran2811', type: 'output' },
          { text: '  Venture:  www.pixex.me', type: 'output' },
        ];
        break;
      case 'clear':
        setHistory([]);
        setInputValue('');
        return;
      default:
        response = [
          { text: `Command "${trimmed}" not recognized.`, type: 'error' },
          { text: 'Type "help" to view the full command matrix.', type: 'output' },
        ];
    }

    setHistory([...newHistory, ...response]);
    setInputValue('');
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(inputValue);
  };

  return (
    <div className="terminal-glass rounded-xl border border-neutral-200 overflow-hidden flex flex-col h-[460px] shadow-sm">
      {/* Top bar */}
      <div className="bg-neutral-100/80 px-4 py-2.5 border-b border-neutral-200/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold flex items-center gap-1.5">
            Core Diagnostics CLI <Cpu className="w-3 h-3 text-accent" />
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/20 border border-red-500/40" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
          <div className="w-2 h-2 rounded-full bg-green-500/20 border border-green-500/40" />
        </div>
      </div>

      {/* Terminal Screen output */}
      <div
        className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2 select-text bg-white/70"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((line, idx) => (
          <div
            key={idx}
            className={`${
              line.type === 'input'
                ? 'text-neutral-900 font-bold'
                : line.type === 'success'
                ? 'text-emerald-700 font-semibold'
                : line.type === 'error'
                ? 'text-accent font-bold'
                : 'text-neutral-600'
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Command Presets */}
      <div className="bg-neutral-50 px-4 py-2 border-t border-neutral-200/60 flex flex-wrap gap-1.5 items-center">
        <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mr-1 flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5 text-accent" /> Click Preset:
        </span>
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => handleCommand(p.cmd)}
            className="font-mono text-[10px] bg-white hover:bg-neutral-900 border border-neutral-200 px-2 py-0.5 rounded text-neutral-600 hover:text-white transition-all cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Inputs form */}
      <form
        onSubmit={onFormSubmit}
        className="bg-neutral-100/50 px-4 py-3 border-t border-neutral-200/60 flex items-center gap-2"
      >
        <span className="font-mono text-xs text-accent font-bold select-none">visitor@karan-core:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="help"
          className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-neutral-800 placeholder-neutral-400 p-0"
        />
        <button
          type="submit"
          className="p-1 hover:bg-neutral-200 rounded text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
