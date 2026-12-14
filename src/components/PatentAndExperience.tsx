import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronRight,
  Cpu,
  Pause,
  Play,
  Presentation,
  RotateCcw,
} from 'lucide-react';
import { INTERNSHIPS, PATENT_DESIGN, PRESENTATIONS, PROFILE, PROJECTS, ROBOTICS_HIGHLIGHTS } from '../data/cvData';
import { soundEngine } from '../utils/sound';

interface StoryReelItem {
  id: string;
  badge: string;
  title: string;
  org: string;
  period: string;
  scenes: {
    caption: string;
    detail: string;
    metric: string;
    visualType: 'telemetry' | 'pipeline' | 'speed' | 'voice' | 'cnn' | 'audio';
  }[];
  bullets: string[];
}

const STORY_REELS: StoryReelItem[] = [
  {
    id: 'pratinik',
    badge: 'Internship 01',
    title: 'Artificial Intelligence Intern',
    org: 'Pratinik Infotech · Remote',
    period: 'Jun 2026 – Jul 2026',
    scenes: [
      {
        caption: 'Scene 1 · Sensor Ingestion & Feature Engineering',
        detail: 'Collected raw industrial equipment telemetry and engineered predictive health indicators.',
        metric: 'Multi-Channel Sensor Telemetry',
        visualType: 'telemetry',
      },
      {
        caption: 'Scene 2 · Failure Forecasting & FastAPI Backend',
        detail: 'Trained ML failure-prediction models served via FastAPI for real-time equipment health alerts.',
        metric: 'Proactive Failure Forecasting',
        visualType: 'pipeline',
      },
      {
        caption: 'Scene 3 · Live Dashboard & Technical Report',
        detail: 'Built maintenance planning visualizations and authored a technical report on impact & limitations.',
        metric: 'Full Deployment Guide Delivered',
        visualType: 'telemetry',
      },
    ],
    bullets: INTERNSHIPS[0].bullets,
  },
  {
    id: 'growthlink-ds',
    badge: 'Internship 02',
    title: 'Data Science Intern',
    org: 'GrowthLink · Remote',
    period: 'Feb 2025 – Mar 2025',
    scenes: [
      {
        caption: 'Scene 1 · Preprocessing Optimization',
        detail: 'Streamlined real-world dataset cleaning and feature transformation in Java.',
        metric: '35% Faster Data Handling',
        visualType: 'pipeline',
      },
      {
        caption: 'Scene 2 · Java Predictive Engine',
        detail: 'Trained and evaluated movie-rating classification models with statistical behavior analysis.',
        metric: '>82% Classification Accuracy',
        visualType: 'cnn',
      },
      {
        caption: 'Scene 3 · Evaluation Visualization',
        detail: 'Produced diagnostic charts tracking precision, distribution shifts, and calibration.',
        metric: 'Reproducible Java Pipeline',
        visualType: 'telemetry',
      },
    ],
    bullets: INTERNSHIPS[1].bullets,
  },
  {
    id: 'growthlink-web',
    badge: 'Internship 03',
    title: 'Web Development Intern',
    org: 'GrowthLink · Remote',
    period: 'Feb 2025 – Mar 2025',
    scenes: [
      {
        caption: 'Scene 1 · Legacy Architecture Audit',
        detail: 'Diagnosed render bottlenecks and rigid layout debt across legacy web pages.',
        metric: 'Baseline Bottleneck Profiled',
        visualType: 'speed',
      },
      {
        caption: 'Scene 2 · Scratch HTML/CSS/JS Rebuild',
        detail: 'Rebuilt responsive UI components from scratch with modular front-end state logic.',
        metric: '>50% Page-Load Reduction',
        visualType: 'speed',
      },
      {
        caption: 'Scene 3 · Usability & Performance Polish',
        detail: 'Delivered reusable component architecture optimized for mobile and desktop viewports.',
        metric: '2x Faster Responsive UX',
        visualType: 'pipeline',
      },
    ],
    bullets: INTERNSHIPS[2].bullets,
  },
  {
    id: 'move-pricer',
    badge: 'MIT AI Hackathon',
    title: 'Move-Pricer AI Agent',
    org: 'MIT AI Hackathon · Solo Architecture',
    period: 'Hackathon Build',
    scenes: [
      {
        caption: 'Scene 1 · Voice-Enabled Route Intelligence',
        detail: 'Designed voice input parsing, routing logic, and pricing estimation independently.',
        metric: '+78% Pricing Accuracy',
        visualType: 'voice',
      },
      {
        caption: 'Scene 2 · Automated Price Discovery & CSV Export',
        detail: 'Eliminated manual quote lookup and automated structured CSV reporting.',
        metric: '65% Less Manual Data Entry',
        visualType: 'pipeline',
      },
      {
        caption: 'Scene 3 · Sub-Baseline Latency',
        detail: 'Engineered streamlined backend inference returning route estimates rapidly.',
        metric: '60% Faster Responses',
        visualType: 'speed',
      },
    ],
    bullets: PROJECTS[1].bullets,
  },
  {
    id: 'image-authenticity',
    badge: 'Deep Learning · Team of 10',
    title: 'Image Authenticity Checker',
    org: 'CI Coursework · TensorFlow CNN',
    period: 'Real vs. Fake Detection',
    scenes: [
      {
        caption: 'Scene 1 · Normalization & Noise Augmentation',
        detail: 'Engineered preprocessing pipeline boosting resilience on noisy image sets.',
        metric: '+27% Noisy Dataset Robustness',
        visualType: 'cnn',
      },
      {
        caption: 'Scene 2 · Hyperparameter Tuning & CNN Training',
        detail: 'Owned full end-to-end training, evaluation, and inference optimization.',
        metric: '99% Train / 84% Val Accuracy',
        visualType: 'cnn',
      },
      {
        caption: 'Scene 3 · Accelerated Training Loop',
        detail: 'Tuned model convergence parameters inside a 10-person research engineering team.',
        metric: '35% Training Time Cut',
        visualType: 'speed',
      },
    ],
    bullets: PROJECTS[2].bullets,
  },
  {
    id: 'music-mashup',
    badge: 'Web Audio · Netlify',
    title: 'Music MashUp Website',
    org: 'Self Project · Live Deployment',
    period: 'Real-Time Audio Visualizer',
    scenes: [
      {
        caption: 'Scene 1 · Real-Time Frequency Analysis',
        detail: 'Built client-side FFT waveform visualizer rendering live audio spectra.',
        metric: '92% Waveform Accuracy',
        visualType: 'audio',
      },
      {
        caption: 'Scene 2 · In-Browser Track Merging',
        detail: 'Combined multi-track audio blending without external server roundtrips.',
        metric: '35% Faster Page Load',
        visualType: 'pipeline',
      },
      {
        caption: 'Scene 3 · Production Netlify Hosting',
        detail: 'Shipped via GitHub CI/CD maintaining continuous online availability.',
        metric: '99.9% Deployment Uptime',
        visualType: 'audio',
      },
    ],
    bullets: PROJECTS[3].bullets,
  },
];

export const PatentAndExperience: React.FC = () => {
  const [selectedReel, setSelectedReel] = useState<StoryReelItem>(STORY_REELS[0]);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const reelCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSceneIdx((s) => (s + 1) % selectedReel.scenes.length);
          return 0;
        }
        return prev + 2.5;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [playing, selectedReel]);

  useEffect(() => {
    const canvas = reelCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 640;
    const H = 220;
    let rafId = 0;
    let t = 0;

    const scene = selectedReel.scenes[sceneIdx] ?? selectedReel.scenes[0];

    const renderScene = () => {
      if (playing) t += 0.04;
      ctx.fillStyle = '#130921';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(244, 114, 182, 0.14)';
      ctx.lineWidth = 1;
      for (let x = 40; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 40; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      if (scene.visualType === 'telemetry' || scene.visualType === 'voice' || scene.visualType === 'audio') {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const amp = scene.visualType === 'audio' ? 42 : 28;
          const y =
            H / 2 +
            Math.sin(x * 0.025 + t * 1.8) * amp +
            Math.cos(x * 0.055 - t * 1.1) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = scene.visualType === 'voice' ? '#C4B5FD' : '#F472B6';
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, H * 0.28);
        ctx.lineTo(W, H * 0.28);
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.5)';
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (scene.visualType === 'speed') {
        const legacyPct = 0.48 + 0.1 * Math.sin(t);
        const fastPct = 0.92;
        ctx.fillStyle = '#2F184D';
        ctx.fillRect(60, 68, 520, 22);
        ctx.fillRect(60, 126, 520, 22);

        ctx.fillStyle = '#A855F7';
        ctx.fillRect(60, 68, 520 * legacyPct, 22);
        ctx.fillStyle = '#EC4899';
        ctx.fillRect(60, 126, 520 * fastPct, 22);

        ctx.fillStyle = '#FCE7F3';
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText('BASELINE', 60, 58);
        ctx.fillText('OPTIMIZED (+50% TO +60% FASTER)', 60, 116);
      } else {
        const boxes = 5;
        for (let i = 0; i < boxes; i++) {
          const bx = 65 + i * 112;
          const by = H / 2 - 26;
          const active = Math.floor(t * 1.5) % boxes === i;
          ctx.fillStyle = active ? '#DB2777' : '#2C1547';
          ctx.strokeStyle = active ? '#FDE68A' : '#7E42B8';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(bx, by, 76, 52, 8);
          } else {
            ctx.rect(bx, by, 76, 52);
          }
          ctx.fill();
          ctx.stroke();

          if (i < boxes - 1) {
            ctx.beginPath();
            ctx.moveTo(bx + 76, H / 2);
            ctx.lineTo(bx + 112, H / 2);
            ctx.strokeStyle = '#F472B6';
            ctx.stroke();
          }

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`STAGE 0${i + 1}`, bx + 38, H / 2 + 4);
          ctx.textAlign = 'left';
        }
      }

      rafId = requestAnimationFrame(renderScene);
    };

    rafId = requestAnimationFrame(renderScene);
    return () => cancelAnimationFrame(rafId);
  }, [selectedReel, sceneIdx, playing]);

  const selectReel = (item: StoryReelItem) => {
    setSelectedReel(item);
    setSceneIdx(0);
    setProgress(0);
    setPlaying(true);
    soundEngine.playSelect();
  };

  const activeScene = selectedReel.scenes[sceneIdx] ?? selectedReel.scenes[0];

  return (
    <section id="patent" className="border-b border-[#3D215B] bg-[#0E0718] py-14">
      <div className="mx-auto max-w-[1380px] px-6">
        {/* UK Patent Design & Public Presentations */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-[#442366] bg-[#1B0F2E] lg:col-span-5">
            <img
              src={PROFILE.patentImage}
              alt="Isometric technical illustration of the Multi-Agent Gaming Coordination Computer Hub UK registered design"
              referrerPolicy="no-referrer"
              className="h-full min-h-[260px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#442366] bg-[#1B0F2E] p-7 lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium text-[#F472B6]">
                03. INTELLECTUAL PROPERTY &amp; CONFERENCE PRESENTATIONS
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-white">{PATENT_DESIGN.title}</h2>
              <p className="mt-1.5 font-mono text-xs font-medium text-[#C084FC] tabular-nums">
                {PATENT_DESIGN.registration} · Grant date: {PATENT_DESIGN.grantDate}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#E2D4F0]">{PATENT_DESIGN.summary}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#C4A8DF]">{PATENT_DESIGN.significance}</p>
            </div>

            <div className="mt-6 border-t border-[#3D215B] pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Presentation className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                <span>Public Presentations (2026)</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PRESENTATIONS.map((talk) => (
                  <div key={talk.title} className="rounded-lg border border-[#442366] bg-[#130921] p-4">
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
          </div>
        </div>

        {/* Interactive Video-Style Story Reel Player */}
        <div id="experience" className="mt-14">
          <div className="border-b border-[#3D215B] pb-5">
            <p className="font-mono text-xs font-medium text-[#F472B6]">
              04. INTERNSHIP &amp; PROJECT STORY REEL
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-white">
              Click any internship or engineering build to watch its animated breakdown
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-4">
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#C4A8DF]">
                <Briefcase className="h-3.5 w-3.5 text-[#F472B6]" aria-hidden="true" />
                <span>SELECT AN INTERNSHIP OR BUILD TO PLAY</span>
              </p>

              {STORY_REELS.map((item) => {
                const active = selectedReel.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectReel(item)}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-[#F472B6] bg-[#DB2777]/20 text-white'
                        : 'border-[#442366] bg-[#1B0F2E] text-[#E2D4F0] hover:border-[#7E42B8]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium text-[#C084FC]">
                        {item.badge} · {item.period}
                      </p>
                      <p className="mt-0.5 truncate font-serif text-base font-semibold text-white">{item.title}</p>
                      <p className="truncate text-xs text-[#B99FD3]">{item.org}</p>
                    </div>
                    <ChevronRight
                      className={`ml-2 h-4 w-4 shrink-0 ${active ? 'text-[#F472B6]' : 'text-[#7E42B8]'}`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-xl border border-[#442366] bg-[#1B0F2E]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3D215B] bg-[#160B26] px-5 py-3.5">
                  <div>
                    <p className="font-mono text-[11px] font-medium text-[#C084FC]">
                      {selectedReel.badge} · {selectedReel.org}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-white">{selectedReel.title}</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying((p) => !p);
                        soundEngine.playSelect();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                    >
                      {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{playing ? 'Pause Reel' : 'Play Reel'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSceneIdx(0);
                        setProgress(0);
                        setPlaying(true);
                        soundEngine.playSelect();
                      }}
                      aria-label="Restart story reel"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#4C2A70] bg-[#130921] text-[#DCC8EE] hover:border-[#F472B6] hover:text-[#F472B6]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="relative bg-[#130921]">
                  <canvas
                    ref={reelCanvasRef}
                    width={640}
                    height={220}
                    aria-label="Animated storyboard visualization for selected internship or project"
                    className="block w-full"
                  />

                  <div className="border-t border-[#3D215B] bg-[#160B26] px-5 py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono text-xs font-semibold text-[#C084FC]">{activeScene.caption}</p>
                      <span className="font-mono text-xs font-semibold text-[#F472B6]">{activeScene.metric}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-white">{activeScene.detail}</p>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {selectedReel.scenes.map((sc, i) => {
                        const isCur = i === sceneIdx;
                        const pct = i < sceneIdx ? 100 : isCur ? progress : 0;
                        return (
                          <button
                            key={sc.caption}
                            type="button"
                            onClick={() => {
                              setSceneIdx(i);
                              setProgress(0);
                              soundEngine.playSelect();
                            }}
                            className="text-left"
                          >
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#311A4D]">
                              <div
                                className="h-full bg-gradient-to-r from-[#EC4899] to-[#A855F7]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <p
                              className={`mt-1.5 truncate font-mono text-[10px] ${
                                isCur ? 'font-semibold text-white' : 'text-[#B99FD3]'
                              }`}
                            >
                              0{i + 1}. {sc.metric}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#3D215B] p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C084FC]">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>Detailed CV Responsibilities &amp; Outcomes</span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {selectedReel.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E2D4F0]">
                        <Award className="mt-1 h-3.5 w-3.5 shrink-0 text-[#F472B6]" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Robotics & Competitive Systems Highlights */}
          <div className="mt-10 rounded-xl border border-[#442366] bg-[#1B0F2E] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3D215B] pb-3">
              <p className="font-mono text-xs font-semibold text-[#F472B6]">
                ROBOTICS, SECURITY &amp; HARDWARE COMPETITIONS
              </p>
              <span className="text-xs text-[#B99FD3]">Part of 24 hackathons &amp; technical certifications</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {ROBOTICS_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="rounded-lg border border-[#442366] bg-[#130921] p-4">
                  <p className="font-mono text-[11px] font-medium text-[#C084FC]">{item.category}</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E2D4F0]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
