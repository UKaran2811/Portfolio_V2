import React, { useState, useEffect } from 'react';
import { WebGLCanvas } from './components/WebGLCanvas';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { CognitiveMap } from './components/CognitiveMap';
import { ChronicleGrid } from './components/ChronicleGrid';
import {
  Cpu,
  Mail,
  Linkedin,
  Github,
  Terminal,
  ExternalLink,
  Copy,
  Check,
  MapPin,
  Sparkles,
  Award,
  Globe,
  Volume2,
  VolumeX,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ambientSoundscape } from './lib/audio';

type SectionMode = 0 | 1 | 2 | 3;

export default function App() {
  const [activeMode, setActiveMode] = useState<SectionMode>(0);
  const [currentTime, setCurrentTime] = useState('');
  const [copiedText, setCopiedText] = useState<'email' | 'phone' | null>(null);

  // WebGL shader variables customizable by the user
  const [warpFactor, setWarpFactor] = useState(1.0);
  const [colorShift, setColorShift] = useState(0.0);
  const [speedMultiplier, setSpeedMultiplier] = useState(1.0);

  // Audio & Cursor states
  const [audioMuted, setAudioMuted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [lastMailto, setLastMailto] = useState('');
  const [lastBody, setLastBody] = useState('');
  const [submitStatus, setSubmitStatus] = useState<{ type: 'idle' | 'success' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  // Track cursor position & hover states
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Ambient soundscape initialization on interaction
  useEffect(() => {
    const handleInteraction = () => {
      ambientSoundscape.init();
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  const handleToggleMute = () => {
    const nextMuteState = !audioMuted;
    setAudioMuted(nextMuteState);
    ambientSoundscape.setMute(nextMuteState);
  };

  // Calculate real-time UTC timestamp
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setCurrentTime(d.toUTCString());
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleResetShader = () => {
    setWarpFactor(1.0);
    setColorShift(0.0);
    setSpeedMultiplier(1.0);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setSubmitStatus({
        type: 'error',
        text: '⚠️ Please fill in Name, Email, and Message before generating feed.',
      });
      return;
    }

    const emailBody = `Hi Karan,\n\nMy Name is ${name} (${email})\n\nSubject: ${subject || 'Collaboration'}\n\n${message}`;
    const mailtoUrl = `mailto:karanuchadiya2811@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(emailBody)}`;
    
    setLastMailto(mailtoUrl);
    setLastBody(emailBody);

    // Create an anchor link and click it to bypass sandboxed iframe restrictions
    try {
      const tempLink = document.createElement('a');
      tempLink.href = mailtoUrl;
      tempLink.target = '_blank';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    } catch (err) {
      console.warn('Programmatic click failed, using direct href fallback:', err);
      window.location.href = mailtoUrl;
    }

    setSubmitStatus({
      type: 'success',
      text: '✓ Opening local mail client. Thank you!',
    });
  };

  // Nav menus matching sections
  const navTabs = [
    { mode: 0 as SectionMode, label: '00 // Core Sandbox' },
    { mode: 1 as SectionMode, label: '01 // Synapse Map' },
    { mode: 2 as SectionMode, label: '02 // The Chronicle' },
    { mode: 3 as SectionMode, label: '03 // Direct Sync' },
  ];

  return (
    <div className="relative min-h-screen bg-transparent text-neutral-800 selection:bg-accent selection:text-white flex flex-col font-sans overflow-x-hidden md:cursor-none">
      {/* 1. TICKER BAND */}
      <div className="bg-white border-b border-neutral-200/80 text-neutral-700 overflow-hidden py-1.5 select-none relative z-50 shadow-sm">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex gap-16 font-mono text-[10px] uppercase font-bold tracking-widest text-neutral-600">
            <span>◆ Python</span>
            <span>◆ FastAPI</span>
            <span>◆ Machine Learning</span>
            <span>◆ Deep Learning</span>
            <span>◆ LLMs & RAG Pipelines</span>
            <span>◆ Neural Networks</span>
            <span>◆ Natural Language Processing</span>
            <span>◆ Vector Databases</span>
            <span>◆ PostgreSQL & SQL</span>
            <span>◆ Computer Vision</span>
            <span>◆ API Development</span>
            <span>◆ Containerized Deployment</span>
          </div>
          {/* Duplicate for infinite loop */}
          <div className="flex gap-16 font-mono text-[10px] uppercase font-bold tracking-widest pl-16 text-neutral-600">
            <span>◆ Python</span>
            <span>◆ FastAPI</span>
            <span>◆ Machine Learning</span>
            <span>◆ Deep Learning</span>
            <span>◆ LLMs & RAG Pipelines</span>
            <span>◆ Neural Networks</span>
            <span>◆ Natural Language Processing</span>
            <span>◆ Vector Databases</span>
            <span>◆ PostgreSQL & SQL</span>
            <span>◆ Computer Vision</span>
            <span>◆ API Development</span>
            <span>◆ Containerized Deployment</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN COCKPIT HUD (HEADER) */}
      <header className="sticky top-0 z-40 terminal-glass border-b border-neutral-200/60 px-6 py-4 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center font-mono font-bold text-white shadow-sm shadow-black/10">
              KU
            </div>
            <div>
              <div className="font-serif text-lg font-bold tracking-tight text-neutral-900">
                Karan Uchadiya
              </div>
            </div>
          </div>

          {/* Real-time Telemetry readouts */}
          <div className="hidden lg:flex items-center gap-8 font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
            <div className="space-y-0.5">
              <span className="text-neutral-500 block text-[8px]">System Coordinates</span>
              <span className="text-neutral-800 font-bold block">Anand, Gujarat, IN</span>
            </div>
            <div className="space-y-0.5 border-l border-neutral-200 pl-6">
              <span className="text-neutral-500 block text-[8px]">System Clock (UTC)</span>
              <span className="text-accent font-bold block">{currentTime || 'SYNCING...'}</span>
            </div>
            <button
              onClick={handleToggleMute}
              className="space-y-0.5 border-l border-neutral-200 pl-6 text-left cursor-pointer hover:text-neutral-900 transition-colors flex items-center gap-2"
              title="Toggle Ambient Soundscape"
            >
              <div className="space-y-0.5">
                <span className="text-neutral-500 block text-[8px]">Audio Feed</span>
                <span className="text-neutral-800 font-bold block flex items-center gap-1">
                  {audioMuted ? <VolumeX className="w-3.5 h-3.5 text-accent" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />}
                  {audioMuted ? 'MUTED' : 'ONLINE'}
                </span>
              </div>
            </button>
          </div>

          {/* Experimental non-linear navigation tabs */}
          <nav className="flex items-center gap-1 bg-neutral-100/80 p-1 rounded-xl border border-neutral-200/60">
            {navTabs.map((tab) => (
              <button
                key={tab.mode}
                onClick={() => setActiveMode(tab.mode)}
                className={`font-mono text-[10px] uppercase tracking-wider px-3.5 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  activeMode === tab.mode
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/40'
                }`}
              >
                {tab.mode === activeMode ? (
                  <span className="flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-white animate-ping" />
                    {tab.label.split(' // ')[1]}
                  </span>
                ) : (
                  tab.label.split(' // ')[1]
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* 3. INTERACTIVE SHADER BACKDROP SHOWCASE */}
      <main className="flex-1 relative min-h-[calc(100vh-140px)] flex flex-col justify-center py-12 px-6">
        {/* The 3D WebGL Element */}
        <WebGLCanvas
          sectionMode={activeMode}
          warpFactor={warpFactor}
          colorShift={colorShift}
          speedMultiplier={speedMultiplier}
        />

        {/* Content Container (Floats on top of WebGL Backdrop) */}
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <AnimatePresence mode="wait">
            {activeMode === 0 && (
              <motion.div
                key="core"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Hero left details */}
                <div className="lg:col-span-7 space-y-8">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-accent/5 border border-accent/20 rounded-lg px-3 py-1 font-mono text-[10px] uppercase text-accent font-bold tracking-widest select-none shadow-sm shadow-accent/5">
                      <Sparkles className="w-3.5 h-3.5" /> B.Tech Computer Science & Design Portfolio
                    </div>
                    {/* Big display typography */}
                    <h1 className="font-sans text-5xl md:text-7xl font-extrabold text-neutral-900 tracking-tighter uppercase leading-[0.9] flex flex-col">
                      <span>Building</span>
                      <span className="text-accent select-none glow-text-red">
                        Intelligent
                      </span>
                      <span>Systems.</span>
                    </h1>
                  </div>

                  {/* Aesthetic Lora Quote */}
                  <p className="font-serif text-lg md:text-xl text-neutral-700 leading-relaxed max-w-xl italic">
                    "Building optimized deep learning architectures, intelligent agents, and scalable backend pipelines that turn complex data into production-ready intelligence."
                  </p>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <button
                      onClick={() => setActiveMode(1)}
                      className="px-6 py-3 rounded-xl bg-neutral-900 hover:bg-accent text-white font-mono text-xs uppercase font-extrabold tracking-widest shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      Explore Synapse Map
                    </button>
                    <button
                      onClick={() => setActiveMode(3)}
                      className="px-6 py-3 rounded-xl bg-white hover:bg-neutral-50 text-neutral-800 font-mono text-xs uppercase font-extrabold tracking-widest border border-neutral-200 shadow-sm transition-all cursor-pointer"
                    >
                      Sync Credentials
                    </button>
                  </div>
                </div>

                {/* Hero Right Controls & Diagnostic Terminals */}
                <div className="lg:col-span-5">
                  {/* Interactive mock terminal widget */}
                  <InteractiveTerminal />
                </div>
              </motion.div>
            )}

            {activeMode === 1 && (
              <motion.div
                key="synapse"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div className="space-y-1 max-w-xl">
                  <span className="font-mono text-[9px] text-accent uppercase tracking-widest font-bold block">
                    Matrix Hub Sector 01
                  </span>
                  <h2 className="font-sans text-3xl font-black text-neutral-900 uppercase tracking-tight">
                    Cognitive Synapse Map
                  </h2>
                  <p className="font-serif text-sm text-neutral-600">
                    A multi-dimensional view mapping Karan's developer skill competencies to actual real-world projects and active server-side deployments. Click projects to see full documentation.
                  </p>
                </div>

                {/* Cognitive Connective node grid */}
                <CognitiveMap />
              </motion.div>
            )}

            {activeMode === 2 && (
              <motion.div
                key="chronicle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div className="space-y-1 max-w-xl">
                  <span className="font-mono text-[9px] text-accent uppercase tracking-widest font-bold block">
                    Matrix Hub Sector 02
                  </span>
                  <h2 className="font-sans text-3xl font-black text-neutral-900 uppercase tracking-tight">
                    The Chronicle Stream
                  </h2>
                  <p className="font-serif text-sm text-neutral-600">
                    Chronological bento log detailing academic records, active ML internships at MicraSquare, campus placement leadership, and national awards (Eureka Jr. E-Cell IIT Bombay AIR 1st).
                  </p>
                </div>

                {/* Filterable Chronicle Grid */}
                <ChronicleGrid />
              </motion.div>
            )}

            {activeMode === 3 && (
              <motion.div
                key="sync"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Left Sync lines */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[9px] text-accent uppercase tracking-widest font-bold block">
                      Matrix Hub Sector 03
                    </span>
                    <h2 className="font-sans text-3xl font-black text-neutral-900 uppercase tracking-tight">
                      Direct Connection Sync
                    </h2>
                    <p className="font-serif text-sm text-neutral-600">
                      Let's collaborate, innovate, and create something impactful together. Reach out directly via email or use the secure transmission packet builder below.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {/* Copyable Email */}
                    <div className="terminal-glass border border-neutral-200 rounded-xl p-4 flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/5 text-accent rounded-lg">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest block">
                            Direct Mail Secure Link
                          </span>
                          <span className="font-mono text-xs text-neutral-800 block">
                            karanuchadiya2811@gmail.com
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopy('karanuchadiya2811@gmail.com', 'email')}
                        className="p-2 rounded bg-neutral-100 hover:bg-neutral-900 hover:text-white text-neutral-500 transition-all cursor-pointer"
                        title="Copy to Clipboard"
                      >
                        {copiedText === 'email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* Copied check box for feedback */}
                    <AnimatePresence>
                      {copiedText && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="font-mono text-[10px] text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 py-2 text-center rounded-lg font-bold"
                        >
                          ✓ Copied secure {copiedText} line to clipboard buffer.
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Vector social buttons */}
                    <div className="flex gap-2">
                      <a
                        href="https://www.linkedin.com/in/karan-uchadiya/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 font-mono text-[10px] uppercase font-bold py-3 border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-950 hover:border-neutral-950 hover:text-white shadow-sm transition-all rounded-lg cursor-pointer"
                      >
                        LinkedIn <Linkedin className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="https://github.com/UKaran2811"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 font-mono text-[10px] uppercase font-bold py-3 border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-950 hover:border-neutral-950 hover:text-white shadow-sm transition-all rounded-lg cursor-pointer"
                      >
                        GitHub <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Form Cockpit */}
                <div className="lg:col-span-7">
                  {submitStatus.type === 'success' ? (
                    <div className="terminal-glass border border-neutral-200 rounded-xl p-6 shadow-sm space-y-5 relative overflow-hidden glow-border-emerald">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-radial from-emerald-500/5 to-transparent pointer-events-none" />
                      
                      <div className="flex flex-col items-center text-center space-y-3 py-4">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center animate-pulse">
                          <Check className="w-6 h-6" />
                        </div>
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-800">
                          Transmission Enveloped
                        </h4>
                        <p className="font-serif text-xs text-neutral-600 max-w-sm leading-relaxed">
                          Your email was compiled successfully! Since you are viewing this portfolio in an iframe sandbox, your browser might block automatically launching your local mail client. Use the pathways below to guarantee delivery:
                        </p>
                      </div>

                      <div className="space-y-3">
                        {/* Primary direct mailto trigger */}
                        <a
                          href={lastMailto}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase font-extrabold tracking-widest shadow-sm transition-all cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" /> Launch Mail Client Manually
                        </a>

                        <div className="grid grid-cols-2 gap-3">
                          {/* Copy Content button */}
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(lastBody);
                              setCopiedText('email');
                              setTimeout(() => setCopiedText(null), 2000);
                            }}
                            className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" /> {copiedText === 'email' ? 'Copied Body' : 'Copy Message Body'}
                          </button>

                          {/* Reset form button */}
                          <button
                            type="button"
                            onClick={() => {
                              setSubmitStatus({ type: 'idle', text: '' });
                              setName('');
                              setEmail('');
                              setSubject('');
                              setMessage('');
                            }}
                            className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" /> Draft New Packet
                          </button>
                        </div>
                      </div>

                      {copiedText === 'email' && (
                        <div className="text-center font-mono text-[9px] text-emerald-500 bg-emerald-50/50 p-1.5 rounded border border-emerald-100">
                          ✓ Message body copied to clipboard! You can paste it directly in your email client.
                        </div>
                      )}
                    </div>
                  ) : (
                    <form
                      onSubmit={handleContactSubmit}
                      className="terminal-glass border border-neutral-200 rounded-xl p-6 shadow-sm space-y-4 relative overflow-hidden glow-border-red"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-radial from-accent/5 to-transparent pointer-events-none" />
                      <span className="font-mono text-[9px] text-accent uppercase tracking-widest font-bold block border-b border-neutral-200 pb-1">
                        📬 Transmission Message Packet Builder
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name input */}
                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block font-bold">
                            Sender Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Jane Smith"
                            className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 focus:bg-white rounded-lg px-3 py-2 text-xs text-neutral-800 font-mono outline-none transition-all placeholder-neutral-400"
                          />
                        </div>

                        {/* Email input */}
                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block font-bold">
                            Sender Email *
                          </label>
                          <input
                            type="type"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jane@company.com"
                            className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 focus:bg-white rounded-lg px-3 py-2 text-xs text-neutral-800 font-mono outline-none transition-all placeholder-neutral-400"
                          />
                        </div>
                      </div>

                      {/* Subject input */}
                      <div className="space-y-1">
                        <label className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block font-bold">
                          Subject Theme
                        </label>
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Collaboration / Project Query / Technical Discussion"
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 focus:bg-white rounded-lg px-3 py-2 text-xs text-neutral-800 font-mono outline-none transition-all placeholder-neutral-400"
                        />
                      </div>

                      {/* Message text */}
                      <div className="space-y-1">
                        <label className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block font-bold">
                          Packet Content *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Enter your message details..."
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 focus:bg-white rounded-lg px-3 py-2 text-xs text-neutral-800 font-serif outline-none transition-all placeholder-neutral-400 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-neutral-900 hover:bg-accent text-white font-mono text-xs uppercase font-extrabold tracking-widest shadow-sm hover:shadow-accent/10 transition-all cursor-pointer"
                      >
                        Fire Transmission Envelope
                      </button>

                      {submitStatus.text && submitStatus.type === 'error' && (
                        <div className="text-center font-mono text-[10px] p-2.5 rounded-lg border font-bold bg-accent/10 border-accent/20 text-accent">
                          {submitStatus.text}
                        </div>
                      )}
                    </form>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* 4. HIGH-END SCI-FI FOOTER */}
      <footer className="terminal-glass border-t border-neutral-200 px-6 py-6 text-center select-none relative z-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
          <div className="flex items-center gap-2.5 text-neutral-600">
            <Cpu className="w-3.5 h-3.5 text-accent" />
            <span>© {new Date().getFullYear()} Karan Uchadiya. All Rights Shipped.</span>
          </div>
          <div className="flex items-center gap-6 text-neutral-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-accent" /> Surat · Anand, Gujarat, India
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-accent" /> Vol. 2.0 // Quantum Core Edition
            </span>
          </div>
        </div>
      </footer>

      {/* Custom Cursor */}
      <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999]">
        <motion.div
          className="fixed w-2.5 h-2.5 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2"
          animate={{
            x: mousePos.x,
            y: mousePos.y,
            scale: isHovering ? 1.5 : 1,
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 450, mass: 0.1 }}
        />
        <motion.div
          className="fixed w-7 h-7 border border-accent/40 rounded-full -translate-x-1/2 -translate-y-1/2"
          animate={{
            x: mousePos.x,
            y: mousePos.y,
            scale: isHovering ? 1.8 : 1,
            borderColor: isHovering ? 'rgba(185, 28, 28, 0.8)' : 'rgba(185, 28, 28, 0.4)',
            backgroundColor: isHovering ? 'rgba(185, 28, 28, 0.05)' : 'rgba(0, 0, 0, 0)',
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.2 }}
        />
      </div>
    </div>
  );
}
