import React, { useState, useRef, useEffect } from 'react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { ArrowUpRight, Code, Brain, Link, Database, Sparkles, Monitor, Shield, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SKILLS_MAP = [
  { id: 'python', name: 'Python 3.x', icon: Code, projects: ['seatsense', 'labellens'] },
  { id: 'ml', name: 'Machine Learning', icon: Brain, projects: ['seatsense', 'labellens'] },
  { id: 'rag', name: 'RAG Pipelines & LLMs', icon: Sparkles, projects: ['labellens', 'datalens'] },
  { id: 'api', name: 'FastAPI / Flask', icon: Monitor, projects: ['seatsense', 'eventos'] },
  { id: 'db', name: 'PostgreSQL & Databases', icon: Database, projects: ['eventos', 'seatsense'] },
  { id: 'privacy', name: 'Privacy & Security', icon: Shield, projects: ['datalens'] },
];

export const CognitiveMap: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS_DATA[0]);
  const [activeStep, setActiveStep] = useState(0); // for RAG step-through
  const [breathState, setBreathState] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [selectedLens, setSelectedLens] = useState<'users' | 'loads' | 'anomalies'>('users');
  const [seats, setSeats] = useState<{ id: number; no: string; status: 'occupied' | 'vacant' }[]>([
    { id: 1, no: 'L1', status: 'occupied' },
    { id: 2, no: 'M2', status: 'vacant' },
    { id: 3, no: 'U3', status: 'occupied' },
    { id: 4, no: 'L4', status: 'vacant' },
    { id: 5, no: 'M5', status: 'occupied' },
    { id: 6, no: 'U6', status: 'occupied' },
    { id: 7, no: 'SL7', status: 'vacant' },
    { id: 8, no: 'SU8', status: 'vacant' },
    { id: 9, no: 'L9', status: 'occupied' },
    { id: 10, no: 'M10', status: 'vacant' },
  ]);

  const skillRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const projectRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<{ from: { x: number; y: number }; to: { x: number; y: number }; active: boolean }[]>([]);

  // Periodically update breathing text for PauseRoom
  useEffect(() => {
    const timer = setInterval(() => {
      setBreathState((prev) => {
        if (prev === 'Inhale') return 'Hold';
        if (prev === 'Hold') return 'Exhale';
        return 'Inhale';
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Recalculate connecting SVG lines between hovered skill and associated projects
  useEffect(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();

    const newLines = [];
    if (hoveredSkill) {
      const skillNode = skillRefs.current[hoveredSkill];
      const skillMeta = SKILLS_MAP.find((s) => s.id === hoveredSkill);
      if (skillNode && skillMeta) {
        const sRect = skillNode.getBoundingClientRect();
        const fromX = sRect.left - containerRect.left + sRect.width / 2;
        const fromY = sRect.top - containerRect.top + sRect.height / 2;

        skillMeta.projects.forEach((projId) => {
          const projNode = projectRefs.current[projId];
          if (projNode) {
            const pRect = projNode.getBoundingClientRect();
            const toX = pRect.left - containerRect.left + pRect.width / 2;
            const toY = pRect.top - containerRect.top + pRect.height / 2;
            newLines.push({
              from: { x: fromX, y: fromY },
              to: { x: toX, y: toY },
              active: true,
            });
          }
        });
      }
    } else {
      // Connect active project with its associated skills
      const projId = selectedProject.id;
      const skillsLinked = SKILLS_MAP.filter((s) => s.projects.includes(projId));
      const projNode = projectRefs.current[projId];
      if (projNode) {
        const pRect = projNode.getBoundingClientRect();
        const toX = pRect.left - containerRect.left + pRect.width / 2;
        const toY = pRect.top - containerRect.top + pRect.height / 2;

        skillsLinked.forEach((skill) => {
          const sNode = skillRefs.current[skill.id];
          if (sNode) {
            const sRect = sNode.getBoundingClientRect();
            const fromX = sRect.left - containerRect.left + sRect.width / 2;
            const fromY = sRect.top - containerRect.top + sRect.height / 2;
            newLines.push({
              from: { x: fromX, y: fromY },
              to: { x: toX, y: toY },
              active: false,
            });
          }
        });
      }
    }
    setLines(newLines);
  }, [hoveredSkill, selectedProject]);

  const toggleSeat = (id: number) => {
    setSeats(
      seats.map((s) => (s.id === id ? { ...s, status: s.status === 'occupied' ? 'vacant' : 'occupied' } : s))
    );
  };

  const getWeightedVacancyScore = () => {
    const vacantCount = seats.filter((s) => s.status === 'vacant').length;
    return ((vacantCount / seats.length) * 100).toFixed(0);
  };

  return (
    <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start select-none">
      {/* Dynamic Connector SVGs */}
      <svg className="absolute inset-0 pointer-events-none hidden md:block" style={{ zIndex: 1, width: '100%', height: '100%' }}>
        {lines.map((l, i) => (
          <g key={i}>
            {/* Background line shadow */}
            <path
              d={`M ${l.from.x} ${l.from.y} C ${(l.from.x + l.to.x) / 2} ${l.from.y}, ${(l.from.x + l.to.x) / 2} ${l.to.y}, ${l.to.x} ${l.to.y}`}
              fill="none"
              stroke={l.active ? 'rgba(185, 28, 28, 0.3)' : 'rgba(0, 0, 0, 0.04)'}
              strokeWidth={l.active ? 3 : 1.5}
              className="transition-all duration-300"
            />
            {/* Animated foreground laser dot */}
            {l.active && (
              <path
                d={`M ${l.from.x} ${l.from.y} C ${(l.from.x + l.to.x) / 2} ${l.from.y}, ${(l.from.x + l.to.x) / 2} ${l.to.y}, ${l.to.x} ${l.to.y}`}
                fill="none"
                stroke="#b91c1c"
                strokeWidth={2}
                strokeDasharray="10 120"
                strokeDashoffset="0"
                className="transition-all"
                style={{
                  animation: 'strokePlay 1.5s linear infinite',
                }}
              />
            )}
          </g>
        ))}
      </svg>
      <style>{`
        @keyframes strokePlay {
          from { stroke-dashoffset: 130; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* LEFT COLUMN: Selected Deployment Pipelines */}
      <div className="lg:col-span-5 space-y-6 relative" style={{ zIndex: 2 }}>
        <div className="terminal-glass rounded-xl p-5 border border-neutral-200 shadow-sm bg-white/95">
          <h3 className="font-mono text-[10px] font-bold text-accent uppercase tracking-widest mb-4">
            Selected Deployment Pipelines
          </h3>
          <div className="space-y-2">
            {PROJECTS_DATA.map((proj) => {
              const isSelected = selectedProject.id === proj.id;
              const isHighlighted = hoveredSkill !== null && SKILLS_MAP.find((s) => s.id === hoveredSkill)?.projects.includes(proj.id);
              return (
                <button
                  key={proj.id}
                  ref={(el) => { projectRefs.current[proj.id] = el; }}
                  onClick={() => setSelectedProject(proj)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-neutral-50 border-accent text-neutral-900'
                      : isHighlighted
                      ? 'bg-accent/5 border-accent/20 text-neutral-800'
                      : 'bg-white/60 border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
                  }`}
                >
                  <div>
                    <div className="font-serif text-sm font-bold">{proj.title}</div>
                    <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider mt-0.5">
                      {proj.type}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-mono text-[8px] uppercase tracking-widest px-1.5 py-0.5 border rounded ${
                      proj.status === 'live'
                        ? 'text-emerald-700 bg-emerald-500/10 border-emerald-500/20'
                        : proj.status === 'platform'
                        ? 'text-cyan-700 bg-cyan-500/10 border-cyan-500/20'
                        : 'text-neutral-500 bg-neutral-100 border-neutral-200'
                    }`}>
                      {proj.status}
                    </span>
                    <ArrowUpRight className={`w-3.5 h-3.5 ${isSelected ? 'text-accent' : 'text-neutral-400'}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Story Drawer */}
      <div className="lg:col-span-7 relative" style={{ zIndex: 2 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="terminal-glass rounded-xl p-6 border border-neutral-200 shadow-sm relative overflow-hidden bg-white/95"
          >
            {/* Abstract code blueprint background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-accent/5 to-transparent pointer-events-none" />

            <div className="flex justify-between items-start gap-4 pb-4 border-b border-neutral-200 mb-5">
              <div>
                <span className="font-mono text-[9px] text-accent uppercase tracking-widest font-bold">
                  Active Simulation Feed
                </span>
                <h2 className="font-serif text-2xl font-bold text-neutral-900 tracking-tight mt-1">
                  {selectedProject.title}
                </h2>
              </div>
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] uppercase bg-neutral-900 hover:bg-accent border border-neutral-900 hover:border-accent text-white px-3 py-1.5 rounded-lg font-bold transition-all"
                >
                  Launch App <Link className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* VISUAL MOCK COMPONENT */}
            <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-5 mb-5 shadow-inner">
              <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block mb-4 border-b border-neutral-200/60 pb-1">
                🖥 Interactive Sandbox Simulation
              </span>

              {/* SEATSENSE AI MOCK */}
              {selectedProject.visualType === 'seats' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-neutral-500">Coach composition grid (SL Sleeper):</span>
                    <span className="font-mono text-xs text-emerald-700 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      Vacancy Index: {getWeightedVacancyScore()}%
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 max-w-sm mx-auto">
                    {seats.map((seat) => (
                      <button
                        key={seat.id}
                        onClick={() => toggleSeat(seat.id)}
                        className={`p-2.5 rounded font-mono text-xs font-bold border transition-all cursor-pointer ${
                          seat.status === 'occupied'
                            ? 'bg-rose-5 border-rose-200 text-rose-700 hover:bg-rose-100'
                            : 'bg-emerald-5 border-emerald-200 text-emerald-700 hover:bg-emerald-100 shadow-sm shadow-emerald-500/5'
                        }`}
                      >
                        {seat.no}
                        <div className="text-[8px] opacity-60 font-medium">
                          {seat.status === 'occupied' ? 'OCC' : 'VAC'}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center border border-neutral-200/80">
                    <p className="font-mono text-[10px] text-neutral-500 leading-normal">
                      💡 <span className="text-neutral-900 font-semibold">SeatSense Logic:</span> Click any berth above to toggle occupant status. The algorithm instantly recalculates vacancy matrices using BFS travel-segment combinations.
                    </p>
                  </div>
                </div>
              )}

              {/* LABELLENS RAG MOCK */}
              {selectedProject.visualType === 'labellens' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-neutral-500">LabelLens RAG Ingestion Flow:</span>
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((s) => (
                        <button
                          key={s}
                          onClick={() => setActiveStep(s)}
                          className={`w-5 h-1.5 rounded-full transition-all cursor-pointer ${
                            activeStep === s ? 'bg-accent' : 'bg-neutral-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="min-h-[100px] flex items-center justify-center bg-white rounded-lg p-4 text-center border border-neutral-200/80 relative overflow-hidden">
                    {activeStep === 0 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1 max-w-xs">
                        <div className="text-lg">📸</div>
                        <div className="font-mono text-xs font-bold text-neutral-800 uppercase tracking-wider">
                          1. Ingredient Scan & Parsing
                        </div>
                        <p className="font-mono text-[10px] text-neutral-500">
                          Parses chemical additive codes (e.g. INS 621, E320, Tartrazine) directly from food product package images.
                        </p>
                      </motion.div>
                    )}
                    {activeStep === 1 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1 max-w-xs">
                        <div className="text-lg">🗂</div>
                        <div className="font-mono text-xs font-bold text-accent uppercase tracking-wider">
                          2. Vector Database Retrieval
                        </div>
                        <p className="font-mono text-[10px] text-neutral-500">
                          Queries local nutritional databases and medical literature to extract factual health flags and food regulations.
                        </p>
                      </motion.div>
                    )}
                    {activeStep === 2 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1 max-w-xs">
                        <div className="text-lg">📝</div>
                        <div className="font-mono text-xs font-bold text-emerald-700 uppercase tracking-wider">
                          3. LabelLens Truth Report
                        </div>
                        <p className="font-mono text-[10px] text-neutral-500">
                          Formulates clear, plain-English allergen reports to bypass misleading marketing health claims.
                        </p>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500">
                    <button
                      onClick={() => setActiveStep((p) => Math.max(0, p - 1))}
                      className="hover:text-neutral-900 transition-colors cursor-pointer"
                      disabled={activeStep === 0}
                    >
                      ← Previous
                    </button>
                    <button
                      onClick={() => setActiveStep((p) => Math.min(2, p + 1))}
                      className="hover:text-neutral-900 transition-colors cursor-pointer"
                      disabled={activeStep === 2}
                    >
                      Next Step →
                    </button>
                  </div>
                </div>
              )}

              {/* DATALENS AI MOCK */}
              {selectedProject.visualType === 'datalens' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-neutral-500">Semantic Query Focal Filter:</span>
                    <div className="flex gap-1.5">
                      {(['users', 'loads', 'anomalies'] as const).map((lens) => (
                        <button
                          key={lens}
                          onClick={() => setSelectedLens(lens)}
                          className={`font-mono text-[9px] uppercase px-2 py-1 rounded border cursor-pointer transition-all ${
                            selectedLens === lens
                              ? 'bg-accent border-accent text-white font-bold'
                              : 'bg-white border-neutral-200 text-neutral-500 hover:text-neutral-900'
                          }`}
                        >
                          {lens}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-neutral-200/80 space-y-2.5">
                    {selectedLens === 'users' && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-[9px] text-neutral-500 border-b border-neutral-100 pb-1">
                          <span>VECTOR CLUSTER</span>
                          <span>MATCH DEGREE</span>
                        </div>
                        {[
                          { label: 'Active Consumer Cohort', val: '0.982' },
                          { label: 'Regional Demographics', val: '0.841' },
                          { label: 'Latency Outliers', val: '0.510' }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between animate-pulse">
                            <span className="font-serif text-xs text-neutral-700">{item.label}</span>
                            <span className="font-mono text-xs font-bold text-accent">{item.val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedLens === 'loads' && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-[9px] text-neutral-500 border-b border-neutral-100 pb-1">
                          <span>PIPELINE ENGINE</span>
                          <span>CONCURRENCY</span>
                        </div>
                        {[
                          { label: 'RAG Semantic Ingestion', val: '24.1 ms' },
                          { label: 'Vector Indexing Thread', val: '12.8 ms' },
                          { label: 'Metadata Cataloger', val: '4.5 ms' }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <span className="font-serif text-xs text-neutral-700">{item.label}</span>
                            <span className="font-mono text-xs font-bold text-neutral-800">{item.val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedLens === 'anomalies' && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-[9px] text-neutral-500 border-b border-neutral-100 pb-1">
                          <span>SYSTEM ANOMALY</span>
                          <span>THREAT SCORE</span>
                        </div>
                        {[
                          { label: 'Concurrent Token Spike', val: '0.04 - Safe' },
                          { label: 'Cross-origin Request Flood', val: '0.11 - Guarded' },
                          { label: 'Model Hallucination Signal', val: '0.01 - Clean' }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <span className="font-serif text-xs text-neutral-700">{item.label}</span>
                            <span className="font-mono text-xs font-bold text-emerald-700">{item.val}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="bg-neutral-100 rounded-lg p-2.5 text-center border border-neutral-200">
                    <p className="font-mono text-[10px] text-neutral-500 leading-normal">
                      💡 <span className="text-neutral-900 font-semibold">DataLens AI Grounding:</span> Dynamically projecting high-dimensional data vectors into clear semantic lenses. Click tabs above to change lens focal views.
                    </p>
                  </div>
                </div>
              )}

              {/* EVENTOS TICKET MOCK */}
              {selectedProject.visualType === 'event' && (
                <div className="space-y-4 max-w-sm mx-auto">
                  <div className="border border-dashed border-neutral-300 bg-white rounded-xl p-4 relative overflow-hidden flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="font-mono text-[8px] text-accent uppercase tracking-widest font-bold">
                        EventOS Admission Pass
                      </div>
                      <div className="font-serif text-md font-bold text-neutral-900">PROUDYOGIKI '26</div>
                      <div className="font-mono text-[9px] text-neutral-600">Holder: Karan S. Uchadiya</div>
                      <div className="font-mono text-[8px] text-neutral-500">ID: 12302130601073</div>
                    </div>
                    {/* Fake QR */}
                    <div className="w-14 h-14 bg-white p-1 border border-neutral-200 rounded relative">
                      <div className="grid grid-cols-4 gap-0.5 w-full h-full bg-black">
                        {[...Array(16)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-full h-full ${
                              (i + 3) % 3 === 0 || i === 0 || i === 15 ? 'bg-white' : 'bg-black'
                            }`}
                          />
                        ))}
                      </div>
                      {/* Scanning laser line */}
                      <div className="absolute left-0 right-0 h-0.5 bg-accent top-0 animate-[scan_2s_infinite]" />
                    </div>
                  </div>
                  <style>{`
                    @keyframes scan {
                      0%, 100% { top: 0%; opacity: 0; }
                      50% { top: 100%; opacity: 1; }
                    }
                  `}</style>
                </div>
              )}

              {/* PIXEX MOCK */}
              {selectedProject.visualType === 'pixex' && (
                <div className="p-4 flex flex-col items-center justify-center space-y-4">
                  <div className="flex gap-4 items-center justify-center">
                    <div className="w-16 h-16 rounded-xl border border-neutral-200 bg-white flex flex-col items-center justify-center font-mono hover:border-accent hover:text-accent transition-colors">
                      <Code className="w-5 h-5 mb-1 text-neutral-600" />
                      <span className="text-[8px] uppercase tracking-wider text-neutral-500">Build</span>
                    </div>
                    <div className="w-16 h-16 rounded-xl border border-neutral-200 bg-white flex flex-col items-center justify-center font-mono hover:border-accent hover:text-accent transition-colors">
                      <Brain className="w-5 h-5 mb-1 text-neutral-600" />
                      <span className="text-[8px] uppercase tracking-wider text-neutral-500">Design</span>
                    </div>
                    <div className="w-16 h-16 rounded-xl border border-neutral-200 bg-white flex flex-col items-center justify-center font-mono hover:border-accent hover:text-accent transition-colors">
                      <Monitor className="w-5 h-5 mb-1 text-neutral-600" />
                      <span className="text-[8px] uppercase tracking-wider text-neutral-500">Shipped</span>
                    </div>
                  </div>
                  <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider text-center">
                    Co-founded Web & Product Studio with active clients and live URLs.
                  </div>
                </div>
              )}
            </div>

            {/* Bullets text summary */}
            <div className="space-y-3 mb-5">
              <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block border-b border-neutral-200 pb-1">
                ⚙ Candidate Contributions
              </span>
              <ul className="space-y-2.5">
                {selectedProject.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3 text-xs leading-relaxed text-neutral-700 font-serif">
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-neutral-200">
              {selectedProject.tech.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] text-neutral-600 bg-neutral-100 border border-neutral-200 px-2.5 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* BOTTOM SECTION: Core Cognitive Synapses */}
      <div className="lg:col-span-12 relative font-sans animate-fade-in" style={{ zIndex: 2 }}>
        <div className="terminal-glass rounded-xl p-6 border border-neutral-200 shadow-sm bg-white/95">
          <h3 className="font-mono text-[10px] font-bold text-accent uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            Core Cognitive Synapses
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILLS_MAP.map((skill) => {
              const Icon = skill.icon;
              const isActive = hoveredSkill === skill.id || (hoveredSkill === null && skill.projects.includes(selectedProject.id));
              return (
                <button
                  key={skill.id}
                  ref={(el) => { skillRefs.current[skill.id] = el; }}
                  onMouseEnter={() => setHoveredSkill(skill.id)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-accent/5 border-accent/30 text-neutral-900 shadow-sm'
                      : 'bg-white/60 border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-accent/15 text-accent' : 'bg-neutral-100 text-neutral-400'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold block text-neutral-800">{skill.name}</span>
                      <span className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest mt-0.5 block">
                        {skill.projects.length} connected
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[9px] text-neutral-500 mt-4 leading-normal">
            *Hover over a skill node to trace glowing synapse pathways directly to the real engineering repositories that leverage them.
          </p>
        </div>
      </div>
    </div>
  );
};
