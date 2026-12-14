import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  FileDown,
  Gamepad2,
  Hand,
  Home,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  COMPETITIONS_LIST,
  COURSEWORK,
  DOLL_POSES,
  HOSTED_GAMES,
  INTERNSHIPS,
  PATENT_DESIGN,
  PRESENTATIONS,
  PROFILE,
  PROJECTS,
  RESEARCH_PAPERS,
  ROBOTICS_HIGHLIGHTS,
  SKILLS_GROUPS,
  TEST_SCORES,
  VOLUNTEERING,
} from '../data/cvData';
import { soundEngine } from '../utils/sound';

export type JourneyKey =
  | 'home'
  | 'profile'
  | 'research'
  | 'patent'
  | 'work'
  | 'projects'
  | 'skills'
  | 'goodbye';

type DollPose = 'hello' | 'thinking' | 'clicking' | 'goodbye';

interface DollJourneyHubProps {
  activeJourney: JourneyKey;
  visitedJourneys: JourneyKey[];
  xp: number;
  onSelectJourney: (key: JourneyKey) => void;
  onResetJourney: () => void;
}

const JOURNEY_BUTTONS: {
  key: JourneyKey;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'home', label: 'Home', hint: 'Welcome stage', icon: Home },
  { key: 'profile', label: 'Profile', hint: 'About, photo & scores', icon: User },
  { key: 'research', label: 'Research', hint: '5-paper research map', icon: BookOpen },
  { key: 'patent', label: 'Patent & Talks', hint: 'UK patent & praise', icon: Award },
  { key: 'work', label: 'Work', hint: '3 internships stream', icon: Briefcase },
  { key: 'projects', label: 'Projects & Games', hint: 'CNN, robotics & 3 games', icon: Gamepad2 },
  { key: 'skills', label: 'Skills', hint: 'Technical loadout', icon: Code2 },
  { key: 'goodbye', label: 'Bye-Bye', hint: 'Farewell & contact', icon: Hand },
];

const RESEARCH_MAP_POSITIONS: { id: string; x: number; y: number; short: string }[] = [
  { id: 'dahp', x: 18, y: 26, short: '01 · DAHP (Springer)' },
  { id: 'debanas', x: 52, y: 20, short: '02 · DEBANAS (IEEE)' },
  { id: 'safe-demo', x: 82, y: 30, short: '03 · SAFE-DEMO (IEEE)' },
  { id: 'cross-cancer', x: 32, y: 74, short: '04 · 9-Cancer ML (IEEE)' },
  { id: 'avca', x: 70, y: 74, short: '05 · AVCA (Ongoing)' },
];

export const DollJourneyHub: React.FC<DollJourneyHubProps> = ({
  activeJourney,
  visitedJourneys,
  xp,
  onSelectJourney,
  onResetJourney,
}) => {
  const [dollPose, setDollPose] = useState<DollPose>('hello');
  const [speechText, setSpeechText] = useState<string>(
    'Hello! Welcome to my portfolio! Pick any journey button below!'
  );
  const [muted, setMuted] = useState(false);
  const [selectedPaperId, setSelectedPaperId] = useState<string>('dahp');
  const [selectedInternshipId, setSelectedInternshipId] = useState<string>('pratinik');
  const [projectTab, setProjectTab] = useState<'all' | 'robotics' | 'games'>('all');
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>(SKILLS_GROUPS[0].category);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    Object.values(DOLL_POSES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (activeJourney === 'home') {
        setDollPose('thinking');
        setSpeechText('Hmm... where should we begin? Profile, Research, Work, or Games?');
      }
    }, 2600);
    return () => clearTimeout(t);
  }, [activeJourney]);

  const handleJourneyClick = (key: JourneyKey) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);

    soundEngine.playSelect();
    setDollPose('clicking');

    const messages: Record<JourneyKey, string> = {
      home: 'Clicking Home! Returning to the welcome stage!',
      profile: 'Clicking Profile! Come learn about me!',
      research: 'Clicking Research! Opening my 5-paper research map!',
      patent: 'Clicking Patent & Talks! Look at my UK Patent & 5CSCT praise!',
      work: 'Clicking Work! Exploring my three internships!',
      projects: 'Clicking Projects & Games! CNN, robotics & 3 playable games!',
      skills: 'Clicking Skills! Opening my technical loadout!',
      goodbye: 'Bye-bye! Thank you for exploring my portfolio!',
    };

    setSpeechText(messages[key]);
    onSelectJourney(key);

    if (key === 'goodbye') {
      soundEngine.playVictory();
      timerRef.current = window.setTimeout(() => {
        setDollPose('goodbye');
      }, 950);
    } else {
      timerRef.current = window.setTimeout(() => {
        setDollPose('thinking');
        setSpeechText('What should we click next? Choose another journey!');
      }, 1500);
    }
  };

  const handleButtonHover = (hint: string, label: string) => {
    if (dollPose === 'clicking') return;
    setDollPose('thinking');
    setSpeechText(`Curious about ${label}? (${hint})`);
  };

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.muted = next;
    if (!next) soundEngine.playSelect();
  };

  const activePaper = RESEARCH_PAPERS.find((p) => p.id === selectedPaperId) ?? RESEARCH_PAPERS[0];
  const activeInternship = INTERNSHIPS.find((i) => i.id === selectedInternshipId) ?? INTERNSHIPS[0];
  const activeSkillObj = SKILLS_GROUPS.find((s) => s.category === selectedSkillGroup) ?? SKILLS_GROUPS[0];
  const level = Math.min(9, 1 + Math.floor(xp / 100));

  return (
    <section
      id="top"
      className="border-b border-[#3D215B] bg-gradient-to-b from-[#0E0718] via-[#160B26] to-[#1D0F33] py-8"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        {/* Top Game HUD Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#442366] bg-[#1B0F2E]/95 px-5 py-3.5 shadow-sm">
          <div>
            <p className="font-mono text-xs font-medium text-[#F472B6]">
              PORTFOLIO · MY PREFERRED NAME IS HRIDI · KIIT B.TECH CSE 2027 · CGPA 8.59 / 10
            </p>
            <h1 className="font-serif text-xl font-semibold text-white sm:text-2xl">
              Debanjana (Hridi) Barua — My Portfolio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <p className="font-mono text-[11px] text-[#B99FD3]">EXPLORER PROGRESS</p>
              <p className="font-mono text-xs font-semibold text-[#FDE68A] tabular-nums">
                LVL 0{level} · {visitedJourneys.length} / {JOURNEY_BUTTONS.length} Journeys · {xp} XP
              </p>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#4C2A70] bg-[#130921] text-[#F5E8FF] hover:border-[#F472B6] hover:text-[#F472B6]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                onResetJourney();
                setDollPose('hello');
                setSpeechText('Hello! Welcome back to my portfolio!');
              }}
              className="rounded-lg border border-[#4C2A70] bg-[#130921] px-3 py-2 text-xs font-medium text-[#DCC8EE] hover:border-[#F472B6] hover:text-white"
            >
              Restart
            </button>
          </div>
        </div>

        {/* Main Two-Column Dress-Up / Video-Game Stage */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT STAGE: 3D Doll Companion + Journey Buttons */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#442366] bg-[#1B0F2E] p-5 shadow-md lg:col-span-4">
            <div>
              {/* Expressive Speech Bubble */}
              <motion.div
                key={speechText}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="mb-3 rounded-xl border border-[#EC4899]/40 bg-[#2A1442] px-4 py-3 text-xs leading-relaxed text-[#FDE8F5]"
              >
                <span className="mr-1.5 font-mono text-[10px] font-semibold text-[#F472B6]">GUIDE:</span>
                {speechText}
              </motion.div>

              {/* 3D Animated Doll Display Frame */}
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#EC4899]/35 bg-gradient-to-br from-[#341A4D] to-[#210F36] ring-1 ring-[#A855F7]/25">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={dollPose}
                    src={DOLL_POSES[dollPose]}
                    alt={`3D animated companion doll in ${dollPose} pose`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.45, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.2 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                {dollPose === 'clicking' && (
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0.95 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.65, repeat: 1 }}
                    className="pointer-events-none absolute top-[22%] right-[17%] h-14 w-14 rounded-full border-2 border-[#F472B6]"
                  />
                )}

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#160A26]/90 via-[#160A26]/45 to-transparent px-4 py-3 text-white">
                  <span className="font-mono text-[11px] font-semibold text-[#FDE68A]">
                    POSE: {dollPose.toUpperCase()}
                  </span>
                  <span className="text-[11px] text-[#FBCFE8]">Click any button below</span>
                </div>
              </div>
            </div>

            {/* Dress-Up / Video-Game Journey Buttons */}
            <div className="mt-4">
              <p className="mb-2 font-mono text-[11px] font-semibold text-[#C4A8DF]">
                CHOOSE A JOURNEY (SHE CLICKS WITH YOU)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {JOURNEY_BUTTONS.map((btn) => {
                  const Icon = btn.icon;
                  const active = activeJourney === btn.key;
                  const visited = visitedJourneys.includes(btn.key);
                  return (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => handleJourneyClick(btn.key)}
                      onMouseEnter={() => handleButtonHover(btn.hint, btn.label)}
                      className={`group relative flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all duration-150 ${
                        active
                          ? 'border-[#F472B6] bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white shadow-sm'
                          : 'border-[#442366] bg-[#130921] text-[#F5E8FF] hover:border-[#F472B6] hover:bg-[#24133B]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#FDE68A]' : 'text-[#F472B6]'}`} />
                        <span className="truncate text-xs font-semibold">{btn.label}</span>
                      </span>
                      {visited && (
                        <CheckCircle2
                          className={`ml-1 h-3.5 w-3.5 shrink-0 ${active ? 'text-white' : 'text-emerald-400'}`}
                          aria-label="Visited"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT STAGE: Dynamic Interactive Journey Viewport */}
          <div className="rounded-2xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeJourney === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-[#F472B6]">
                      STAGE 01 · WELCOME TO THE JOURNEY
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                      A game-inspired research &amp; engineering portfolio crafted for discovery.
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E2D4F0]">
                      Select any journey button beside my companion guide—watch her think, point, and open each
                      chapter of <strong className="text-white">my</strong> portfolio: my profile &amp; verified
                      scores, a 5-paper research map, UK registered design patent &amp; conference praise,
                      internships, CNN &amp; robotics projects, three playable 2D games, and technical skills.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-xl font-semibold text-[#F472B6] tabular-nums">8.59 / 10</p>
                        <p className="mt-1 text-xs text-[#C4A8DF]">KIIT B.Tech CSE CGPA</p>
                      </div>
                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-xl font-semibold text-[#C084FC] tabular-nums">5 Papers</p>
                        <p className="mt-1 text-xs text-[#C4A8DF]">First-Author 5 Research Papers including both conference and Journal papers</p>
                      </div>
                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-xl font-semibold text-[#FDE68A] tabular-nums">16 Feb 2026</p>
                        <p className="mt-1 text-xs text-[#C4A8DF]">UK Patent Granted</p>
                      </div>
                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-xl font-semibold text-emerald-400 tabular-nums">3 Games</p>
                        <p className="mt-1 text-xs text-[#C4A8DF]">Playable Live Inside Site</p>
                      </div>
                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-xl font-semibold text-emerald-400 tabular-nums">3 internships</p>
                        <p className="mt-1 text-xs text-[#C4A8DF]">Internships across AI, Data Science and Web Development</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#3D215B] pt-5">
                    <button
                      type="button"
                      onClick={() => handleJourneyClick('profile')}
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
                    >
                      <span>Start with Profile</span>
                      <ArrowDownRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleJourneyClick('research')}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#4C2A70] bg-[#130921] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F472B6]"
                    >
                      <Compass className="h-4 w-4 text-[#C084FC]" />
                      <span>Open 5-Paper Research Map</span>
                    </button>
                    <a
                      href="#arcade"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#4C2A70] bg-[#130921] px-4 py-2.5 text-xs font-semibold text-[#F472B6] hover:border-[#F472B6]"
                    >
                      <Gamepad2 className="h-4 w-4" />
                      <span>Scroll to Play 2D Games</span>
                    </a>
                  </div>
                </motion.div>
              )}

              {activeJourney === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <img
                      src={PROFILE.portraitImage}
                      alt="My portrait photograph"
                      referrerPolicy="no-referrer"
                      className="h-36 w-28 shrink-0 rounded-2xl border-2 border-[#F472B6]/60 object-cover object-top shadow-md"
                    />
                    <div>
                      <p className="font-mono text-xs font-medium text-[#F472B6]">
                        STAGE 02 · PROFILE &amp; ACADEMIC STANDING
                      </p>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-white">{PROFILE.name}</h2>
                      <p className="mt-0.5 font-mono text-xs font-medium text-[#C084FC]">
                        My preferred name is Hridi
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#C4A8DF]">
                        <MapPin className="h-3.5 w-3.5 text-[#F472B6]" />
                        <span>
                          {PROFILE.university} · {PROFILE.location}
                        </span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#E2D4F0]">
                        {PROFILE.degree} ({PROFILE.years}) with{' '}
                        <strong className="text-[#FDE68A]">CGPA {PROFILE.cgpa}</strong>. Researching multi-agent
                        coordination, seven-layer LLM verification, trustworthy imitation learning, and clinical ML.
                      </p>
                    </div>
                  </div>

                  {/* Verified Test Scores */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {TEST_SCORES.map((s) => (
                      <div key={s.exam} className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <div className="flex items-baseline justify-between">
                          <p className="text-xs font-semibold text-white">{s.exam}</p>
                          <span className="font-mono text-sm font-semibold text-[#FDE68A] tabular-nums">
                            {s.overall}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#C4A8DF]">{s.breakdown}</p>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#F472B6] hover:underline"
                        >
                          <span>Verify Score Report</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                    <p className="font-mono text-[11px] font-semibold text-[#C084FC]">
                      RELEVANT COURSEWORK (20 COURSES)
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E2D4F0]">{COURSEWORK.join(' · ')}</p>
                  </div>

                  <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                    <p className="font-mono text-[11px] font-semibold text-[#C084FC]">
                      EXTRACURRICULAR &amp; COMMUNITY LEADERSHIP
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {VOLUNTEERING.map((v) => (
                        <div key={v.org}>
                          <p className="text-xs font-semibold text-white">
                            {v.org} <span className="font-mono text-[#B99FD3]">({v.period})</span>
                          </p>
                          <p className="mt-1 text-xs text-[#DCC8EE]">{v.bullets[0]}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeJourney === 'research' && (
                <motion.div
                  key="research"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#F472B6]">
                        STAGE 03 · 5-PAPER RESEARCH MAP
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                        Click any paper node on the map to inspect work &amp; publication status
                      </h2>
                    </div>
                    <a href="#research" className="text-xs font-semibold text-[#C084FC] hover:underline">
                      Open Live DAHP &amp; DEBANAS Simulators ↓
                    </a>
                  </div>

                  {/* Interactive 5-Node Research Map */}
                  <div className="relative h-56 w-full overflow-hidden rounded-xl border border-[#5B2E8A] bg-gradient-to-br from-[#23103A] via-[#31164F] to-[#3E1957]">
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="26" x2="52" y2="20" stroke="rgba(244,114,182,0.45)" strokeWidth="0.6" strokeDasharray="2 2" />
                      <line x1="52" y1="20" x2="82" y2="30" stroke="rgba(244,114,182,0.45)" strokeWidth="0.6" strokeDasharray="2 2" />
                      <line x1="18" y1="26" x2="32" y2="74" stroke="rgba(244,114,182,0.45)" strokeWidth="0.6" strokeDasharray="2 2" />
                      <line x1="52" y1="20" x2="70" y2="74" stroke="rgba(244,114,182,0.45)" strokeWidth="0.6" strokeDasharray="2 2" />
                      <line x1="32" y1="74" x2="70" y2="74" stroke="rgba(244,114,182,0.45)" strokeWidth="0.6" strokeDasharray="2 2" />
                      <line x1="82" y1="30" x2="70" y2="74" stroke="rgba(244,114,182,0.45)" strokeWidth="0.6" strokeDasharray="2 2" />
                    </svg>

                    {RESEARCH_MAP_POSITIONS.map((node) => {
                      const active = selectedPaperId === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => {
                            setSelectedPaperId(node.id);
                            soundEngine.playSelect();
                          }}
                          style={{ left: `${node.x}%`, top: `${node.y}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                            active
                              ? 'z-10 scale-105 border-[#FDE68A] bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white shadow-lg'
                              : 'border-[#5B2E8A] bg-[#150A24]/95 text-[#F5E8FF] hover:border-[#F472B6]'
                          }`}
                        >
                          {node.short}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Paper Detail Card */}
                  <div className="rounded-xl border border-[#442366] bg-[#130921] p-5">
                    <p className="font-mono text-xs font-medium text-[#F472B6]">
                      {activePaper.role} · {activePaper.period} · {activePaper.status}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-white">{activePaper.title}</h3>
                    <p className="mt-1 text-xs text-[#B99FD3]">
                      {activePaper.authors} · {activePaper.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#E2D4F0]">{activePaper.summary}</p>

                    <ul className="mt-3 space-y-1.5 border-t border-[#3D215B] pt-3">
                      {activePaper.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs leading-relaxed text-[#E2D4F0]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F472B6]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {activePaper.venueLink && (
                      <div className="mt-3 flex flex-wrap gap-3">
                        {activePaper.venueLink.map((l) => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C084FC] hover:underline"
                          >
                            <span>{l.label}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeJourney === 'patent' && (
                <motion.div
                  key="patent"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  <p className="font-mono text-xs font-medium text-[#F472B6]">
                    STAGE 04 · UK DESIGN PATENT &amp; CONFERENCE PRESENTATIONS
                  </p>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                    <img
                      src={PROFILE.patentImage}
                      alt="Multi-Agent Gaming Coordination Computer Hub UK design patent"
                      referrerPolicy="no-referrer"
                      className="h-52 w-full rounded-xl border border-[#442366] object-cover sm:col-span-5"
                    />
                    <div className="sm:col-span-7">
                      <p className="font-mono text-xs font-semibold text-[#C084FC]">
                        {PATENT_DESIGN.registration} · Granted {PATENT_DESIGN.grantDate}
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-white">{PATENT_DESIGN.title}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#E2D4F0]">{PATENT_DESIGN.summary}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[#C4A8DF]">{PATENT_DESIGN.significance}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#3D215B] pt-4">
                    <p className="font-mono text-xs font-semibold text-[#F472B6]">
                      PUBLIC PRESENTATIONS &amp; COMMITTEE RECOGNITION
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {PRESENTATIONS.map((talk) => (
                        <div key={talk.title} className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                          <p className="font-mono text-[11px] font-medium text-[#C084FC]">
                            {talk.type} · {talk.date}
                          </p>
                          <h3 className="mt-1 text-sm font-semibold text-white">{talk.title}</h3>
                          <p className="mt-1 text-xs font-medium text-[#F472B6]">{talk.venue}</p>
                          <p className="mt-2 text-xs leading-relaxed text-[#E2D4F0]">{talk.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeJourney === 'work' && (
                <motion.div
                  key="work"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#F472B6]">STAGE 05 · INTERNSHIP STREAM</p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                        Industry internships across AI, Data Science &amp; Web Engineering
                      </h2>
                    </div>
                    <a href="#experience" className="text-xs font-semibold text-[#C084FC] hover:underline">
                      Watch Animated Story Reel Player ↓
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {INTERNSHIPS.map((intern) => (
                      <button
                        key={intern.id}
                        type="button"
                        onClick={() => {
                          setSelectedInternshipId(intern.id);
                          soundEngine.playSelect();
                        }}
                        className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selectedInternshipId === intern.id
                            ? 'border-[#F472B6] bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white'
                            : 'border-[#442366] bg-[#130921] text-[#E2D4F0] hover:border-[#F472B6]'
                        }`}
                      >
                        {intern.company} · {intern.role.replace(' Intern', '')}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#442366] bg-[#130921] p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-white">{activeInternship.role}</h3>
                      <span className="font-mono text-xs font-semibold text-[#FDE68A]">{activeInternship.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#F472B6]">
                      {activeInternship.company} · {activeInternship.mode}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {activeInternship.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E2D4F0]">
                          <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-[#F472B6]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeJourney === 'projects' && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#F472B6]">
                        STAGE 06 · PROJECTS, CNN, ROBOTICS &amp; 3 PLAYABLE 2D GAMES
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                        Engineering builds, robotics &amp; browser-based games
                      </h2>
                    </div>

                    <div className="flex gap-1 rounded-lg bg-[#130921] p-1">
                      {(
                        [
                          { id: 'all', label: 'AI & CNN Projects' },
                          { id: 'robotics', label: 'Robotics & Hackathons' },
                          { id: 'games', label: '3 Online 2D Games' },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setProjectTab(t.id);
                            soundEngine.playSelect();
                          }}
                          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            projectTab === t.id
                              ? 'bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white'
                              : 'text-[#C4A8DF] hover:text-white'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {projectTab === 'all' && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id} className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                          <p className="font-mono text-[11px] font-medium text-[#C084FC]">
                            {proj.context} · {proj.period}
                          </p>
                          <h3 className="mt-1 font-serif text-lg font-semibold text-white">{proj.title}</h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#E2D4F0]">{proj.summary}</p>
                          <p className="mt-2 font-mono text-[11px] text-[#F472B6]">{proj.stack.join(' · ')}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {projectTab === 'robotics' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {ROBOTICS_HIGHLIGHTS.map((r) => (
                          <div key={r.title} className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#C084FC]">
                              <Bot className="h-3.5 w-3.5" />
                              <span>{r.category}</span>
                            </div>
                            <h3 className="mt-1.5 font-serif text-base font-semibold text-white">{r.title}</h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#E2D4F0]">{r.description}</p>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-[11px] font-semibold text-[#F472B6]">
                          24 HACKATHONS, ROBOTICS &amp; CERTIFICATIONS
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#E2D4F0]">
                          {COMPETITIONS_LIST.map((c) => c.name).join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}

                  {projectTab === 'games' && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {HOSTED_GAMES.map((g) => (
                        <div key={g.id} className="overflow-hidden rounded-xl border border-[#442366] bg-[#130921]">
                          <img
                            src={g.image}
                            alt={g.title}
                            referrerPolicy="no-referrer"
                            className="h-28 w-full object-cover"
                          />
                          <div className="p-3.5">
                            <h3 className="font-serif text-base font-semibold text-white">{g.title}</h3>
                            <p className="mt-0.5 text-[11px] text-[#C4A8DF]">{g.subtitle}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <a
                                href="#arcade"
                                className="rounded-md bg-[#DB2777] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#BE185D]"
                              >
                                Play Below ↓
                              </a>
                              <a
                                href={g.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-[#5B2E8A] px-2.5 py-1.5 text-[11px] font-medium text-[#C084FC] hover:border-[#F472B6]"
                              >
                                <span>Site</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeJourney === 'skills' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-[#F472B6]">
                      STAGE 07 · TECHNICAL SKILL LOADOUT
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                      Select a skill category to inspect capabilities
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {SKILLS_GROUPS.map((grp) => (
                      <button
                        key={grp.category}
                        type="button"
                        onClick={() => {
                          setSelectedSkillGroup(grp.category);
                          soundEngine.playSelect();
                        }}
                        className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selectedSkillGroup === grp.category
                            ? 'border-[#F472B6] bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white'
                            : 'border-[#442366] bg-[#130921] text-[#E2D4F0] hover:border-[#F472B6]'
                        }`}
                      >
                        {grp.category}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#5B2E8A] bg-[#130921] p-5">
                    <p className="font-mono text-xs font-semibold text-[#C084FC]">{activeSkillObj.category}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-white">{activeSkillObj.items}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SKILLS_GROUPS.filter((g) => g.category !== activeSkillObj.category)
                      .slice(0, 4)
                      .map((g) => (
                        <div key={g.category} className="rounded-lg border border-[#442366] bg-[#160B26] p-3.5">
                          <p className="font-mono text-[11px] font-semibold text-[#F472B6]">{g.category}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#E2D4F0]">{g.items}</p>
                        </div>
                      ))}
                  </div>
                </motion.div>
              )}

              {activeJourney === 'goodbye' && (
                <motion.div
                  key="goodbye"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex h-full flex-col justify-between space-y-5"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-[#F472B6]">STAGE 08 · BYE-BYE &amp; CONNECT</p>
                    <h2 className="mt-1 font-serif text-3xl font-semibold text-white">
                      Thank you for exploring my journey!
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#E2D4F0]">
                      You explored <strong className="text-[#FDE68A]">{visitedJourneys.length}</strong> of{' '}
                      {JOURNEY_BUTTONS.length} chapters. Scroll down anytime to run my live research simulators,
                      watch my internship reels, or play my three 2D games directly inside the arcade.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2 rounded-xl border border-[#442366] bg-[#130921] p-4 text-xs">
                        <p className="font-mono font-semibold text-[#C084FC]">DIRECT CONTACT</p>
                        <p className="flex items-center gap-2 text-white">
                          <Mail className="h-3.5 w-3.5 text-[#F472B6]" />
                          <a href="mailto:hridi.debanjana@gmail.com" className="hover:text-[#F472B6]">
                            hridi.debanjana@gmail.com
                          </a>
                        </p>
                        <p className="flex items-center gap-2 text-white">
                          <Mail className="h-3.5 w-3.5 text-[#F472B6]" />
                          <a href="mailto:itshridi21@gmail.com" className="hover:text-[#F472B6]">
                            itshridi21@gmail.com
                          </a>
                        </p>
                        <p className="flex items-center gap-2 font-mono text-[#DCC8EE]">
                          <Phone className="h-3.5 w-3.5 text-[#F472B6]" />
                          <span>+91 7682939474 · +880 1973497656</span>
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#442366] bg-[#130921] p-4">
                        <p className="font-mono text-xs font-semibold text-[#C084FC]">PROFILES &amp; DOWNLOADS</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={PROFILE.links.pdfCv}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-3 py-2 text-xs font-semibold text-white hover:opacity-90"
                          >
                            <FileDown className="h-3.5 w-3.5" />
                            <span>Official PDF CV</span>
                          </a>
                          <a
                            href={PROFILE.links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#4C2A70] bg-[#1B0F2E] px-3 py-2 text-xs font-medium text-white hover:border-[#F472B6]"
                          >
                            <span>LinkedIn</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={PROFILE.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#4C2A70] bg-[#1B0F2E] px-3 py-2 text-xs font-medium text-white hover:border-[#F472B6]"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
