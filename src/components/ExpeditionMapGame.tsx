import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROFILE, WORLD_LANDMARKS, WorldLandmark } from '../data/cvData';
import { soundEngine } from '../utils/sound';

interface ExpeditionMapGameProps {
  exploredIds: string[];
  xp: number;
  onExploreLandmark: (id: string) => void;
  onCollectArtifact: (id: string) => void;
  collectedArtifacts: string[];
  onResetExploration: () => void;
}

const LOGICAL_WIDTH = 920;
const LOGICAL_HEIGHT = 480;

const PATH_CONNECTIONS: [string, string][] = [
  ['origin', 'multi-agent'],
  ['multi-agent', 'trust-citadel'],
  ['trust-citadel', 'patent-foundry'],
  ['origin', 'industry-guild'],
  ['industry-guild', 'engineering-forge'],
  ['multi-agent', 'engineering-forge'],
  ['engineering-forge', 'arcade-pavilion'],
  ['trust-citadel', 'arcade-pavilion'],
  ['arcade-pavilion', 'civic-courtyard'],
  ['patent-foundry', 'civic-courtyard'],
];

// Adjust coordinates slightly for 920x480 RPG map
const MAP_COORDS: Record<string, { x: number; y: number; zone: string }> = {
  origin: { x: 125, y: 130, zone: 'Academy' },
  'multi-agent': { x: 350, y: 105, zone: 'Research' },
  'trust-citadel': { x: 585, y: 120, zone: 'Safety Lab' },
  'patent-foundry': { x: 785, y: 145, zone: 'Patent Vault' },
  'industry-guild': { x: 185, y: 345, zone: 'Industry' },
  'engineering-forge': { x: 430, y: 310, zone: 'Systems' },
  'arcade-pavilion': { x: 650, y: 355, zone: '2D Arcade' },
  'civic-courtyard': { x: 810, y: 330, zone: 'Outreach' },
};

export const ExpeditionMapGame: React.FC<ExpeditionMapGameProps> = ({
  exploredIds,
  xp,
  onExploreLandmark,
  onCollectArtifact,
  collectedArtifacts,
  onResetExploration,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeLandmark, setActiveLandmark] = useState<WorldLandmark>(WORLD_LANDMARKS[1]);
  const [codexOpen, setCodexOpen] = useState<boolean>(false);
  const [codexTab, setCodexTab] = useState<'lore' | 'evidence'>('lore');
  const [muted, setMuted] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const [nearbyLandmark, setNearbyLandmark] = useState<WorldLandmark | null>(WORLD_LANDMARKS[1]);

  const level = Math.min(9, 1 + Math.floor(xp / 150));
  const levelTitle =
    level >= 6
      ? 'Fellow of Discovery'
      : level >= 4
      ? 'Senior Reviewer'
      : level >= 2
      ? 'Field Researcher'
      : 'Explorer';

  const simRef = useRef({
    px: MAP_COORDS['multi-agent'].x,
    py: MAP_COORDS['multi-agent'].y + 42,
    tx: MAP_COORDS['multi-agent'].x,
    ty: MAP_COORDS['multi-agent'].y + 42,
    facing: 1,
    walkFrame: 0,
    keys: new Set<string>(),
    trail: [] as { x: number; y: number; alpha: number }[],
    stars: Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 197) % 880) + 20,
      y: ((i * 131) % 440) + 20,
      r: (i % 3) * 0.55 + 0.6,
      phase: i * 0.7,
    })),
    packets: PATH_CONNECTIONS.map((pair, i) => ({
      from: pair[0],
      to: pair[1],
      t: (i * 0.19) % 1,
      speed: 0.0022 + (i % 3) * 0.0007,
    })),
    stepTick: 0,
    nearestId: 'multi-agent' as string | null,
  });

  const exploredSetRef = useRef(new Set(exploredIds));
  useEffect(() => {
    exploredSetRef.current = new Set(exploredIds);
  }, [exploredIds]);

  const collectedSetRef = useRef(new Set(collectedArtifacts));
  useEffect(() => {
    collectedSetRef.current = new Set(collectedArtifacts);
  }, [collectedArtifacts]);

  const activeIdRef = useRef(activeLandmark.id);
  useEffect(() => {
    activeIdRef.current = activeLandmark.id;
  }, [activeLandmark]);

  const openCodexFor = useCallback(
    (landmark: WorldLandmark) => {
      const coords = MAP_COORDS[landmark.id];
      if (coords) {
        simRef.current.tx = coords.x;
        simRef.current.ty = coords.y + 42;
      }
      setActiveLandmark(landmark);
      setCodexTab('lore');
      setCodexOpen(true);
      soundEngine.playSelect();
      onExploreLandmark(landmark.id);
    },
    [onExploreLandmark]
  );

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.muted = next;
    if (!next) soundEngine.playSelect();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.03;
      const s = simRef.current;

      const speed = 3.5;
      let kx = 0;
      let ky = 0;
      if (s.keys.has('KeyW') || s.keys.has('ArrowUp')) ky -= 1;
      if (s.keys.has('KeyS') || s.keys.has('ArrowDown')) ky += 1;
      if (s.keys.has('KeyA') || s.keys.has('ArrowLeft')) kx -= 1;
      if (s.keys.has('KeyD') || s.keys.has('ArrowRight')) kx += 1;

      let moving = false;
      if (kx !== 0 || ky !== 0) {
        moving = true;
        if (kx !== 0) s.facing = kx > 0 ? 1 : -1;
        const len = Math.hypot(kx, ky) || 1;
        s.px = Math.max(30, Math.min(LOGICAL_WIDTH - 30, s.px + (kx / len) * speed));
        s.py = Math.max(30, Math.min(LOGICAL_HEIGHT - 30, s.py + (ky / len) * speed));
        s.tx = s.px;
        s.ty = s.py;
      } else {
        const dx = s.tx - s.px;
        const dy = s.ty - s.py;
        const dist = Math.hypot(dx, dy);
        if (dist > 2.5) {
          moving = true;
          if (Math.abs(dx) > 1) s.facing = dx > 0 ? 1 : -1;
          const step = Math.min(dist, 4.6);
          s.px += (dx / dist) * step;
          s.py += (dy / dist) * step;
        }
      }

      if (moving) {
        s.walkFrame += 0.25;
        s.stepTick += 1;
        if (s.stepTick % 12 === 0) {
          soundEngine.playStep();
          s.trail.push({ x: s.px, y: s.py + 10, alpha: 0.75 });
        }
      }

      // Check proximity to landmarks
      let closest: WorldLandmark | null = null;
      let closestDist = 66;
      for (const lm of WORLD_LANDMARKS) {
        const c = MAP_COORDS[lm.id];
        const d = Math.hypot(s.px - c.x, s.py - c.y);
        if (d < closestDist) {
          closestDist = d;
          closest = lm;
        }
      }

      if (closest && closest.id !== s.nearestId) {
        s.nearestId = closest.id;
        setNearbyLandmark(closest);
        setActiveLandmark(closest);
        onExploreLandmark(closest.id);
      } else if (!closest && s.nearestId !== null) {
        s.nearestId = null;
        setNearbyLandmark(null);
      }

      // Background dark RPG atlas terrain
      const grad = ctx.createRadialGradient(
        LOGICAL_WIDTH * 0.5,
        LOGICAL_HEIGHT * 0.45,
        40,
        LOGICAL_WIDTH * 0.5,
        LOGICAL_HEIGHT * 0.5,
        540
      );
      grad.addColorStop(0, '#141B2D');
      grad.addColorStop(1, '#090D16');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // Topographic contour rings
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      for (let r = 80; r <= 440; r += 65) {
        ctx.beginPath();
        ctx.ellipse(LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2, r * 1.45, r * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Subtle RPG coordinate grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      for (let gx = 46; gx < LOGICAL_WIDTH; gx += 46) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, LOGICAL_HEIGHT);
        ctx.stroke();
      }
      for (let gy = 48; gy < LOGICAL_HEIGHT; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(LOGICAL_WIDTH, gy);
        ctx.stroke();
      }

      // Starlight particles
      for (const st of s.stars) {
        const a = 0.2 + 0.35 * Math.sin(time + st.phase);
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 230, 138, ${Math.max(0.08, a)})`;
        ctx.fill();
      }

      // Draw roads between shrines
      for (const [aId, bId] of PATH_CONNECTIONS) {
        const a = MAP_COORDS[aId];
        const b = MAP_COORDS[bId];
        if (!a || !b) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.28)';
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Traveling energy wisps along roads
      for (const pkt of s.packets) {
        pkt.t = (pkt.t + pkt.speed) % 1;
        const a = MAP_COORDS[pkt.from];
        const b = MAP_COORDS[pkt.to];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * pkt.t;
        const y = a.y + (b.y - a.y) * pkt.t;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FBBF24';
        ctx.fill();
      }

      // Trail particles
      s.trail = s.trail.filter((pt) => pt.alpha > 0.04);
      for (const pt of s.trail) {
        pt.alpha *= 0.93;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 63, 94, ${pt.alpha})`;
        ctx.fill();
      }

      // Draw RPG Landmarks (Architectural Shrines / Buildings)
      for (const lm of WORLD_LANDMARKS) {
        const c = MAP_COORDS[lm.id];
        const isActive = lm.id === activeIdRef.current;
        const isCollected = collectedSetRef.current.has(lm.id);
        const isExplored = exploredSetRef.current.has(lm.id);
        const pulse = Math.sin(time * 2.5 + Number(lm.index)) * 2.5;

        // Outer beacon ring
        if (isActive || lm.id === s.nearestId) {
          ctx.beginPath();
          ctx.arc(c.x, c.y, 35 + pulse, 0, Math.PI * 2);
          ctx.strokeStyle = lm.accent;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Shrine pedestal shadow
        ctx.beginPath();
        ctx.ellipse(c.x, c.y + 18, 25, 9, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fill();

        // Shrine polygon / hexagonal base
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI / 3) * i - Math.PI / 6;
          const rx = c.x + Math.cos(ang) * 23;
          const ry = c.y + Math.sin(ang) * 23;
          if (i === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fillStyle = isActive ? '#1E293B' : '#111827';
        ctx.fill();
        ctx.lineWidth = isCollected ? 2.4 : 1.6;
        ctx.strokeStyle = isCollected ? '#10B981' : isExplored ? lm.accent : 'rgba(148, 163, 184, 0.5)';
        ctx.stroke();

        // Building roof / spire icon inside hex
        ctx.fillStyle = isCollected ? '#34D399' : lm.accent;
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lm.index, c.x, c.y);

        // Collected artifact star badge
        if (isCollected) {
          ctx.beginPath();
          ctx.arc(c.x + 17, c.y - 16, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#10B981';
          ctx.fill();
          ctx.fillStyle = '#052E16';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.fillText('✓', c.x + 17, c.y - 15.5);
        }

        // Title plaque
        ctx.font = isActive
          ? '700 12px "Plus Jakarta Sans", sans-serif'
          : '600 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isActive ? '#FFFFFF' : '#E2E8F0';
        ctx.textBaseline = 'top';
        ctx.fillText(lm.title, c.x, c.y + 27);

        // Interactive prompt when nearby
        if (lm.id === s.nearestId) {
          const promptW = 104;
          ctx.fillStyle = '#E11D48';
          ctx.beginPath();
          ctx.roundRect(c.x - promptW / 2, c.y - 46, promptW, 18, 5);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.textBaseline = 'middle';
          ctx.fillText('PRESS E · OPEN', c.x, c.y - 37);
        }
      }

      // Draw destination reticle if walking
      if (Math.hypot(s.tx - s.px, s.ty - s.py) > 6) {
        ctx.beginPath();
        ctx.arc(s.tx, s.ty, 7 + Math.sin(time * 4) * 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Draw RPG Explorer Hero Character
      const bob = moving ? Math.abs(Math.sin(s.walkFrame)) * 3.5 : Math.sin(time * 2) * 1;
      ctx.save();
      ctx.translate(s.px, s.py - bob);

      // Character ground shadow
      ctx.beginPath();
      ctx.ellipse(0, 15 + bob, 11, 4.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.fill();

      // Cloak body
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(-11, 11);
      ctx.lineTo(11, 11);
      ctx.closePath();
      ctx.fillStyle = '#E11D48';
      ctx.fill();
      ctx.strokeStyle = '#FECDD3';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Head / scholar hood
      ctx.beginPath();
      ctx.arc(0, -10, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F8FAFC';
      ctx.fill();
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Directional visor eye dot
      ctx.beginPath();
      ctx.arc(s.facing * 2.5, -10, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = '#0F172A';
      ctx.fill();

      // Floating companion lantern orb
      const orbX = -s.facing * 14;
      const orbY = -6 + Math.sin(time * 3.5) * 2.5;
      ctx.beginPath();
      ctx.arc(orbX, orbY, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FBBF24';
      ctx.fill();

      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [onExploreLandmark]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.focus();
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_WIDTH / rect.width;
    const scaleY = LOGICAL_HEIGHT / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    for (const lm of WORLD_LANDMARKS) {
      const c = MAP_COORDS[lm.id];
      if (Math.hypot(cx - c.x, cy - c.y) <= 36) {
        openCodexFor(lm);
        return;
      }
    }

    simRef.current.tx = Math.max(28, Math.min(LOGICAL_WIDTH - 28, cx));
    simRef.current.ty = Math.max(28, Math.min(LOGICAL_HEIGHT - 28, cy));
    soundEngine.playStep();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const moveKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
    if (moveKeys.includes(e.code)) {
      e.preventDefault();
      simRef.current.keys.add(e.code);
    } else if ((e.code === 'KeyE' || e.code === 'Enter') && nearbyLandmark) {
      e.preventDefault();
      openCodexFor(nearbyLandmark);
    } else if (e.code === 'Escape') {
      setCodexOpen(false);
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    simRef.current.keys.delete(e.code);
  };

  const isArtifactCollected = collectedArtifacts.includes(activeLandmark.id);

  return (
    <section id="top" className="border-b border-slate-800/80 bg-[#090B12]">
      {/* Compact RPG Intro + Player Status Bar */}
      <div className="mx-auto max-w-[1380px] px-6 pt-7 pb-5">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.portraitImage}
              alt="Debanjana Barua portrait"
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 rounded-xl border border-slate-700 object-cover"
            />
            <div>
              <p className="font-mono text-xs text-amber-300">
                Interactive Research Quest &amp; Academic Dossier · KIIT B.Tech CSE 2027 · CGPA 8.59 / 10
              </p>
              <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Explore Debanjana Barua&apos;s CV like a playable world
              </h1>
            </div>
          </div>

          {/* Player RPG HUD */}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-[#111624] px-4 py-3">
            <div>
              <p className="font-mono text-[11px] text-slate-400">RANK</p>
              <p className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                LVL 0{level} · {levelTitle}
              </p>
            </div>
            <div className="h-8 w-px bg-slate-800" aria-hidden="true" />
            <div className="min-w-[120px]">
              <div className="flex justify-between font-mono text-[11px] text-slate-300 tabular-nums">
                <span>XP</span>
                <span>{xp} / 800</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-[#E11D48] transition-transform duration-200"
                  style={{ width: `${Math.min(100, (xp / 800) * 100)}%` }}
                />
              </div>
            </div>
            <div className="h-8 w-px bg-slate-800" aria-hidden="true" />
            <div>
              <p className="font-mono text-[11px] text-slate-400">ARTIFACTS</p>
              <p className="font-mono text-xs font-semibold text-emerald-400 tabular-nums">
                {collectedArtifacts.length} / {WORLD_LANDMARKS.length} Collected
              </p>
            </div>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:border-amber-300 hover:text-amber-300"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onResetExploration}
              aria-label="Reset quest progress"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-rose-400 hover:text-rose-300"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Playable World Map + Slide-Out Game Codex Drawer */}
      <div id="quest-map" className="mx-auto max-w-[1380px] px-6 pb-10">
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B101B]">
          {/* Map Top Control Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#111624] px-4 py-2.5 text-xs">
            <span className="text-slate-300">
              Click any shrine on the map (or walk with <span className="font-mono text-amber-300">WASD / Arrows</span>{' '}
              and press <span className="font-mono text-amber-300">E</span>) to open its interactive game codex.
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-amber-300">
                {keyboardFocused ? 'Keyboard Active' : 'Click Map to Walk'}
              </span>
              {nearbyLandmark && !codexOpen && (
                <button
                  type="button"
                  onClick={() => openCodexFor(nearbyLandmark)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#E11D48] px-3 py-1 text-xs font-semibold text-white hover:bg-[#BE123C]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open {nearbyLandmark.title}</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Playable Canvas World */}
            <div className={codexOpen ? 'lg:col-span-7' : 'lg:col-span-9'}>
              <canvas
                ref={canvasRef}
                width={LOGICAL_WIDTH}
                height={LOGICAL_HEIGHT}
                tabIndex={0}
                onClick={handleCanvasClick}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUp}
                onFocus={() => setKeyboardFocused(true)}
                onBlur={() => {
                  setKeyboardFocused(false);
                  simRef.current.keys.clear();
                }}
                aria-label="Playable 2D RPG world map of Debanjana Barua's research, patent, internships, and 2D games"
                className="block w-full cursor-crosshair focus:outline-none"
              />
            </div>

            {/* Right Sidebar: Either Quest Waypoint Index OR Slide-Out Game Codex! */}
            <div
              className={`border-t border-slate-800 bg-[#111624] lg:border-t-0 lg:border-l ${
                codexOpen ? 'lg:col-span-5' : 'lg:col-span-3'
              }`}
            >
              {!codexOpen ? (
                <div className="flex h-full flex-col justify-between p-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-amber-300">WORLD SHRINES (CLICK TO OPEN)</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Select any destination to walk there and open its interactive quest briefing:
                    </p>
                    <div className="mt-3 space-y-1.5">
                      {WORLD_LANDMARKS.map((lm) => {
                        const collected = collectedArtifacts.includes(lm.id);
                        const isNear = nearbyLandmark?.id === lm.id;
                        return (
                          <button
                            key={lm.id}
                            type="button"
                            onClick={() => openCodexFor(lm)}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                              isNear
                                ? 'border-[#E11D48] bg-[#E11D48]/15 text-white'
                                : 'border-slate-800 bg-[#0B101B] text-slate-200 hover:border-amber-300/60 hover:text-white'
                            }`}
                          >
                            <span className="truncate font-medium">
                              <span className="mr-1.5 font-mono text-amber-300">{lm.index}</span>
                              {lm.title}
                            </span>
                            <span className="ml-2 flex items-center gap-1 shrink-0">
                              {collected && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-800 pt-3">
                    <a
                      href="#arcade"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#BE123C]"
                    >
                      <span>Jump to Playable 2D Games</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                /* Video-Game Quest Codex Drawer */
                <div className="flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] text-amber-300">
                          QUEST {activeLandmark.index} · {activeLandmark.category}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl font-semibold text-white">{activeLandmark.title}</h2>
                        <p className="text-xs font-medium text-rose-300">{activeLandmark.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCodexOpen(false)}
                        aria-label="Close quest codex"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-white hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Codex Dialogue Tabs */}
                    <div className="mt-4 flex gap-1.5 rounded-lg bg-[#090D16] p-1">
                      <button
                        type="button"
                        onClick={() => setCodexTab('lore')}
                        className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                          codexTab === 'lore' ? 'bg-[#E11D48] text-white' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Mission Story
                      </button>
                      <button
                        type="button"
                        onClick={() => setCodexTab('evidence')}
                        className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                          codexTab === 'evidence' ? 'bg-[#E11D48] text-white' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Evidence &amp; Links
                      </button>
                    </div>

                    {codexTab === 'lore' ? (
                      <div className="mt-4 rounded-xl border border-slate-800 bg-[#0B101B] p-4">
                        <p className="font-mono text-[11px] text-slate-400">CODEX ENTRY</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-200">{activeLandmark.summary}</p>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800 bg-[#0B101B] p-4">
                        <p className="font-mono text-[11px] text-slate-400">VERIFIED HIGHLIGHTS</p>
                        <ul className="space-y-2">
                          {activeLandmark.keyFacts.map((f) => (
                            <li key={f} className="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        {activeLandmark.externalLinks && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {activeLandmark.externalLinks.map((lnk) => (
                              <a
                                key={lnk.url}
                                href={lnk.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-amber-300 hover:border-amber-300"
                              >
                                <span>{lnk.label}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Codex Action Footer */}
                  <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4">
                    <button
                      type="button"
                      onClick={() => onCollectArtifact(activeLandmark.id)}
                      disabled={isArtifactCollected}
                      className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                        isArtifactCollected
                          ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                      }`}
                    >
                      {isArtifactCollected ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Artifact Collected (+100 XP Earned)</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          <span>Collect Quest Artifact (+100 XP)</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={activeLandmark.targetSection}
                        onClick={() => soundEngine.playSelect()}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:border-[#E11D48]"
                      >
                        <span>{activeLandmark.actionLabel}</span>
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setCodexOpen(false)}
                        className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white"
                      >
                        Map
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
