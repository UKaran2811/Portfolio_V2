import React, { useState } from 'react';
import { EXPERIENCE_DATA, EDUCATION_DATA, ACHIEVEMENTS_DATA, PARTICIPATIONS_DATA } from '../data';
import { Calendar, Briefcase, GraduationCap, Award, ExternalLink, ShieldCheck, Trophy, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ChronicleFilter = 'all' | 'work' | 'academics' | 'credentials';

export const ChronicleGrid: React.FC = () => {
  const [filter, setFilter] = useState<ChronicleFilter>('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 20 } },
  };

  return (
    <div className="space-y-6 select-none">
      {/* Non-linear experimental filter hub */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest font-bold">
          Chronicle Sector Filtering Matrix
        </span>
        <div className="flex items-center gap-1.5 bg-neutral-100 p-1.5 rounded-xl border border-neutral-200">
          {(['all', 'work', 'academics', 'credentials'] as ChronicleFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                filter === f
                  ? 'bg-accent text-white shadow-md shadow-accent/20'
                  : 'text-neutral-500 hover:text-neutral-900 hover:bg-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* ==================== WORK EXPERIENCE SECTION ==================== */}
          {(filter === 'all' || filter === 'work') &&
            EXPERIENCE_DATA.map((exp) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="terminal-glass rounded-xl p-5 border border-neutral-200/80 hover:border-accent/40 shadow-sm hover:shadow-accent/5 transition-all group relative overflow-hidden bg-white/70"
              >
                {exp.current && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-2 py-0.5 rounded">
                    <span className="w-1 h-1 rounded-full bg-accent animate-ping" />
                    <span className="font-mono text-[8px] text-accent uppercase font-extrabold tracking-widest">
                      Active
                    </span>
                  </div>
                )}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent mt-0.5">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
                      {exp.period}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-neutral-900 group-hover:text-accent transition-colors">
                      {exp.company}
                    </h3>
                    <p className="font-mono text-xs text-neutral-700 font-semibold">
                      {exp.role}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 pt-4 border-t border-neutral-200/60 space-y-2">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="flex gap-2 text-xs text-neutral-600 leading-relaxed font-serif">
                      <span className="text-accent">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-neutral-200/60">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[8px] text-neutral-600 border border-neutral-200 px-2 py-0.5 rounded bg-neutral-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

          {/* ==================== EDUCATION SECTION ==================== */}
          {(filter === 'all' || filter === 'academics') &&
            EDUCATION_DATA.map((edu) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                className="terminal-glass rounded-xl p-5 border border-neutral-200/80 hover:border-accent/40 shadow-sm hover:shadow-accent/5 transition-all group bg-white/70"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
                      {edu.period} • {edu.status}
                    </span>
                    <h3 className="font-serif text-base font-bold text-neutral-900 group-hover:text-accent transition-colors leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="font-sans text-xs text-neutral-600">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-neutral-200/60 bg-neutral-50 rounded-lg p-3">
                  {edu.scores.map((score, sIdx) => (
                    <div key={sIdx} className="space-y-0.5">
                      <div className="font-mono text-[8px] text-neutral-500 uppercase tracking-wider">
                        {score.label}
                      </div>
                      <div className="font-mono text-base font-bold text-neutral-900 tracking-tight">
                        {score.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {edu.badges.map((b) => (
                    <span
                      key={b}
                      className="font-mono text-[8px] text-accent border border-accent/20 px-2 py-0.5 rounded bg-accent/5"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

          {/* ==================== ACHIEVEMENTS SECTION ==================== */}
          {filter === 'all' && (
            <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
              {ACHIEVEMENTS_DATA.map((ach) => (
                <motion.div
                  key={ach.id}
                  variants={itemVariants}
                  className="terminal-glass rounded-xl p-5 border border-neutral-200/80 hover:border-accent/40 hover:bg-neutral-50 shadow-sm transition-all flex flex-col justify-between group cursor-default bg-white/70"
                >
                  <div className="flex justify-between items-start mb-3">
                    <Trophy className="w-4 h-4 text-accent" />
                    <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider font-bold">
                      National Award
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="font-serif text-3xl font-extrabold text-neutral-900 group-hover:text-accent transition-colors tracking-tight">
                      {ach.value}
                    </div>
                    <div className="font-mono text-[10px] text-neutral-800 uppercase tracking-wider font-bold">
                      {ach.label}
                    </div>
                    <p className="font-serif text-xs text-neutral-600 leading-relaxed mt-1.5">
                      {ach.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* ==================== CREDENTIALS / CERTIFICATIONS ==================== */}
          {(filter === 'all' || filter === 'credentials') && (
            <>
              {/* Oracle and Stanford Certs */}
              <motion.div
                variants={itemVariants}
                className="terminal-glass rounded-xl p-5 border border-neutral-200/80 shadow-sm lg:col-span-2 flex flex-col justify-between bg-white/70"
              >
                <div>
                  <h3 className="font-mono text-[10px] font-bold text-accent uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Oracle & Stanford Credentials
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        name: 'AI Foundations Associate',
                        issuer: 'Oracle',
                        link: 'https://drive.google.com/file/d/1EV7NaFbZCl1G6inT-UBsg07esMyT_HVC/view?usp=sharing',
                      },
                      {
                        name: 'Generative AI Professional',
                        issuer: 'Oracle',
                        link: 'https://drive.google.com/file/d/1kPzvfm8tdi0GhtRKQKeDjV_frhmYbja9/view?usp=sharing',
                      },
                      {
                        name: 'Code in Place 2025',
                        issuer: 'Stanford University',
                        link: 'https://drive.google.com/file/d/1G8Xv9isnLEeUGrU5TeahqAilw1Ua56rZ/view?usp=sharing',
                      },
                    ].map((cert, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 border border-neutral-200/80 hover:border-neutral-300 transition-colors group/row"
                      >
                        <div className="space-y-0.5">
                          <div className="font-serif text-sm font-bold text-neutral-900 group-hover/row:text-accent transition-colors">
                            {cert.name}
                          </div>
                          <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider">
                            {cert.issuer} Certification
                          </div>
                        </div>
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded bg-white hover:bg-accent/20 hover:text-accent text-neutral-500 transition-all cursor-pointer border border-neutral-200"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Hackathon track record bento */}
              <motion.div
                variants={itemVariants}
                className="terminal-glass rounded-xl p-5 border border-neutral-200/80 shadow-sm flex flex-col justify-between bg-white/70"
              >
                <div className="space-y-4">
                  <h3 className="font-mono text-[10px] font-bold text-accent uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 animate-pulse" /> Competitive Hackathons
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {PARTICIPATIONS_DATA.map((part) => (
                      <div
                        key={part.id}
                        className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/80 text-center group/p hover:border-accent/30 transition-colors"
                      >
                        <span className="font-mono text-[8px] text-accent uppercase tracking-widest font-extrabold block">
                          {part.type}
                        </span>
                        <span className="font-serif text-sm font-bold text-neutral-900 group-hover/p:text-accent transition-colors block mt-1">
                          {part.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 text-[9px] font-mono text-neutral-500 leading-normal border-t border-neutral-200/60 pt-3">
                  Participated as Lead Technical/Head Designer across national levels including SIH & CVMU Hackathons.
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
