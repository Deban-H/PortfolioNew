import React, { useState } from 'react';
import { ExternalLink, Gamepad2, Maximize2, Play, RotateCcw } from 'lucide-react';
import { HOSTED_GAMES, HostedGame } from '../data/cvData';
import { soundEngine } from '../utils/sound';

export const ArcadePavilion: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<HostedGame>(HOSTED_GAMES[1]);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isFullscreenModal, setIsFullscreenModal] = useState(false);

  const chooseGame = (game: HostedGame) => {
    setSelectedGame(game);
    setReloadNonce((n) => n + 1);
    soundEngine.playSelect();
  };

  return (
    <section
      id="arcade"
      className="border-b border-[#3D215B] bg-gradient-to-b from-[#160B26] to-[#110820] py-14 text-[#FDF4FF]"
    >
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#3D215B] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium text-[#F472B6]">
              05. PLAYABLE 2D GAMES ARCADE · JAVASCRIPT &amp; HTML5 CANVAS
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-white">
              Play my three original 2D games directly inside this website
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#E2D4F0]">
            Select any of the three games below to load and play the live build right inside the arcade cabinet—or open
            each hosted release in a dedicated browser tab.
          </p>
        </div>

        {/* 3 Game Selector Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {HOSTED_GAMES.map((game) => {
            const active = selectedGame.id === game.id;
            return (
              <article
                key={game.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-[#1B0F2E] shadow-lg transition-colors ${
                  active
                    ? 'border-[#F472B6] ring-2 ring-[#F472B6]/30'
                    : 'border-[#442366] hover:border-[#C084FC]'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#130921]">
                    <img
                      src={game.image}
                      alt={`${game.title} artwork`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    {active && (
                      <span className="absolute top-3 left-3 rounded-md bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-sm">
                        Loaded in Cabinet
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] font-medium text-[#FDE68A] tabular-nums">
                      {game.highlightMetric}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-white">{game.title}</h3>
                    <p className="mt-0.5 text-xs text-[#C4A8DF]">{game.subtitle}</p>
                    <ul className="mt-3 space-y-1 text-xs text-[#E2D4F0]">
                      {game.mechanics.map((m) => (
                        <li key={m} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F472B6]" aria-hidden="true" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[#3D215B] bg-[#130921] px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => chooseGame(game)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white'
                        : 'border border-[#4C2A70] bg-[#24133D] text-[#FDF4FF] hover:border-[#F472B6] hover:bg-[#DB2777] hover:text-white'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{active ? 'Playing Below' : 'Play Here'}</span>
                  </button>

                  <a
                    href={game.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#4C2A70] bg-[#1B0F2E] px-3 py-2 text-xs font-medium text-[#C084FC] hover:border-[#F472B6] hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>Open Tab</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Embedded Live Game Cabinet */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#4C2A70] bg-[#130921] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3D215B] bg-[#1B0F2E] px-5 py-3">
            <div className="flex items-center gap-3">
              <Gamepad2 className="h-5 w-5 text-[#F472B6]" aria-hidden="true" />
              <div>
                <p className="font-serif text-base font-semibold text-white">{selectedGame.title}</p>
                <p className="font-mono text-[11px] text-[#C4A8DF]">
                  Click inside the game frame below to focus keyboard controls · {selectedGame.controls}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setReloadNonce((n) => n + 1);
                  soundEngine.playSelect();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#4C2A70] bg-[#130921] px-3 py-1.5 text-xs font-medium text-[#E2D4F0] hover:border-[#F472B6] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restart Game</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFullscreenModal(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#4C2A70] bg-[#130921] px-3 py-1.5 text-xs font-medium text-[#E2D4F0] hover:border-[#F472B6] hover:text-white"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Theater View</span>
              </button>

              <a
                href={selectedGame.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <span>Open Standalone</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative h-[540px] w-full bg-[#0E0718]">
            <iframe
              key={`${selectedGame.id}-${reloadNonce}`}
              src={selectedGame.url}
              title={`Playable embed of ${selectedGame.title}`}
              className="h-full w-full border-0"
              allow="autoplay; fullscreen"
            />
          </div>
        </div>

        {/* Theater View Modal */}
        {isFullscreenModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedGame.title} theater mode`}
            className="fixed inset-0 z-50 flex flex-col bg-[#0E0718]/95 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between pb-3">
              <p className="font-serif text-lg font-semibold text-white">
                {selectedGame.title} ·{' '}
                <span className="font-mono text-xs text-[#F472B6]">{selectedGame.controls}</span>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  className="rounded-lg border border-[#5B2E8A] bg-[#1B0F2E] px-3 py-1.5 text-xs font-medium text-white hover:border-[#F472B6]"
                >
                  Restart
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreenModal(false)}
                  className="rounded-lg bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Close Theater
                </button>
              </div>
            </div>
            <iframe
              key={`theater-${selectedGame.id}-${reloadNonce}`}
              src={selectedGame.url}
              title={`Theater view of ${selectedGame.title}`}
              className="h-full w-full flex-1 rounded-xl border border-[#4C2A70] bg-[#0E0718]"
              allow="autoplay; fullscreen"
            />
          </div>
        )}
      </div>
    </section>
  );
};
