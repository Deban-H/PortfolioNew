import React, { useCallback, useEffect, useState } from 'react';
import { ArcadePavilion } from './components/ArcadePavilion';
import { DollJourneyHub, JourneyKey } from './components/DollJourneyHub';
import { FullAcademicLedger } from './components/FullAcademicLedger';
import { HeaderBar } from './components/HeaderBar';
import { PatentAndExperience } from './components/PatentAndExperience';
import { ResearchAndLabs } from './components/ResearchAndLabs';
import { soundEngine } from './utils/sound';

const STORAGE_KEY = 'debanjana_doll_cv_state_v3';

const VALID_JOURNEYS: JourneyKey[] = [
  'home',
  'profile',
  'research',
  'patent',
  'work',
  'projects',
  'skills',
  'goodbye',
];

interface QuestSave {
  activeJourney: JourneyKey;
  visitedJourneys: JourneyKey[];
  collectedPaperIds: string[];
  xp: number;
}

const DEFAULT_SAVE: QuestSave = {
  activeJourney: 'home',
  visitedJourneys: ['home'],
  collectedPaperIds: [],
  xp: 25,
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0E0718] px-6 text-center text-[#FDF4FF]">
          <h1 className="font-serif text-2xl font-semibold text-white">
            Debanjana (Hridi) Barua — My Portfolio
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#E2D4F0]">
            A temporary display state prevented the view from rendering ({this.state.message}).
          </p>
          <button
            type="button"
            onClick={() => {
              try {
                localStorage.removeItem(STORAGE_KEY);
              } catch {
                // Ignore storage errors
              }
              window.location.reload();
            }}
            className="mt-5 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Reset View &amp; Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [save, setSave] = useState<QuestSave>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          const activeJourney = VALID_JOURNEYS.includes(parsed.activeJourney)
            ? (parsed.activeJourney as JourneyKey)
            : 'home';
          const visited = Array.isArray(parsed.visitedJourneys)
            ? (parsed.visitedJourneys.filter((k: unknown) =>
                VALID_JOURNEYS.includes(k as JourneyKey)
              ) as JourneyKey[])
            : [];
          const collectedPaperIds = Array.isArray(parsed.collectedPaperIds)
            ? parsed.collectedPaperIds.filter((id: unknown) => typeof id === 'string')
            : [];
          const xp = typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 25;
          return {
            activeJourney,
            visitedJourneys: visited.length > 0 ? visited : ['home'],
            collectedPaperIds,
            xp,
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SAVE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage errors
    }
  }, [save]);

  const handleSelectJourney = useCallback((key: JourneyKey) => {
    setSave((prev) => {
      const alreadyVisited = prev.visitedJourneys.includes(key);
      return {
        ...prev,
        activeJourney: key,
        visitedJourneys: alreadyVisited ? prev.visitedJourneys : [...prev.visitedJourneys, key],
        xp: alreadyVisited ? prev.xp : prev.xp + 50,
      };
    });
  }, []);

  const handleCollectPaper = useCallback((id: string) => {
    setSave((prev) => {
      if (prev.collectedPaperIds.includes(id)) return prev;
      soundEngine.playCollectSeal();
      return {
        ...prev,
        collectedPaperIds: [...prev.collectedPaperIds, id],
        xp: prev.xp + 50,
      };
    });
  }, []);

  const handleResetJourney = useCallback(() => {
    soundEngine.playSelect();
    setSave({
      activeJourney: 'home',
      visitedJourneys: ['home'],
      collectedPaperIds: [],
      xp: 25,
    });
  }, []);

  return (
    <AppErrorBoundary>
      <div className="min-h-screen bg-[#0E0718] text-[#FDF4FF]">
        <HeaderBar />
        <main>
          <DollJourneyHub
            activeJourney={save.activeJourney}
            visitedJourneys={save.visitedJourneys}
            xp={save.xp}
            onSelectJourney={handleSelectJourney}
            onResetJourney={handleResetJourney}
          />
          <ResearchAndLabs
            collectedPaperIds={save.collectedPaperIds}
            onCollectPaper={handleCollectPaper}
          />
          <PatentAndExperience />
          <ArcadePavilion />
          <FullAcademicLedger />
        </main>
      </div>
    </AppErrorBoundary>
  );
}
