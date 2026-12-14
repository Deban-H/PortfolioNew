import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartHandshake,
  Mail,
  Phone,
  Trophy,
} from 'lucide-react';
import {
  COMPETITIONS_LIST,
  COURSEWORK,
  PROFILE,
  SKILLS_GROUPS,
  TEST_SCORES,
  VOLUNTEERING,
} from '../data/cvData';
import { soundEngine } from '../utils/sound';

export const FullAcademicLedger: React.FC = () => {
  const [compGroup, setCompGroup] = useState<'All' | 'Hackathons' | 'Robotics & Security' | 'Honors & Design'>('All');
  const [checkpointAnswer, setCheckpointAnswer] = useState<'idle' | 'wrong' | 'correct'>('idle');

  const filteredCompetitions =
    compGroup === 'All' ? COMPETITIONS_LIST : COMPETITIONS_LIST.filter((c) => c.group === compGroup);

  return (
    <section id="ledger" className="bg-[#0E0718] py-14 text-[#FDF4FF]">
      <div className="mx-auto max-w-[1380px] px-6">
        <div className="border-b border-[#3D215B] pb-5">
          <p className="font-mono text-xs font-medium text-[#F472B6]">
            06. COMPLETE ACADEMIC &amp; LEADERSHIP DOSSIER
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-white">
            Education, test scores, competitions, technical skills, and service
          </h2>
        </div>

        {/* Education & Test Scores */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F472B6]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education &amp; Core Coursework</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-white">{PROFILE.degree}</h3>
            <p className="mt-1 text-sm font-medium text-[#E2D4F0]">
              {PROFILE.university} · {PROFILE.years} ·{' '}
              <span className="font-mono font-semibold text-[#FDE68A] tabular-nums">CGPA {PROFILE.cgpa}</span>
            </p>

            <p className="mt-4 text-xs font-semibold text-white">Relevant Coursework (20 Subjects)</p>
            <p className="mt-2 text-xs leading-relaxed text-[#DCC8EE]">{COURSEWORK.join(' · ')}</p>
          </div>

          <div className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F472B6]">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Verified Standardized Test Scores</span>
            </div>
            <div className="mt-4 space-y-4">
              {TEST_SCORES.map((score) => (
                <div key={score.exam} className="rounded-lg border border-[#3D215B] bg-[#130921] p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">{score.exam}</h3>
                    <span className="font-mono text-sm font-semibold text-[#FDE68A] tabular-nums">
                      {score.overall}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-[#C084FC]">{score.date}</p>
                  <p className="mt-2 text-xs text-[#E2D4F0]">{score.breakdown}</p>
                  <a
                    href={score.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#F472B6] hover:text-white hover:underline"
                  >
                    <span>Verify Official Score Report</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 24 Hackathons & Certifications + Technical Skills */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F472B6]">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>24 Hackathons, Robotics &amp; Honors</span>
              </div>

              <div className="flex flex-wrap gap-1 rounded-lg border border-[#3D215B] bg-[#130921] p-1">
                {(['All', 'Hackathons', 'Robotics & Security', 'Honors & Design'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setCompGroup(tab);
                      soundEngine.playSelect();
                    }}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      compGroup === tab
                        ? 'bg-gradient-to-r from-[#DB2777] to-[#9333EA] text-white'
                        : 'text-[#C4A8DF] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filteredCompetitions.map((item) => (
                <li
                  key={item.name}
                  className="rounded-lg border border-[#3D215B] bg-[#130921] px-3 py-2 text-xs font-medium text-[#FDF4FF]"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-6">
            <h3 className="font-serif text-xl font-semibold text-white">Technical Skills Matrix</h3>
            <div className="mt-4 divide-y divide-[#3D215B]">
              {SKILLS_GROUPS.map((group) => (
                <div key={group.category} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-xs font-semibold text-[#F472B6]">{group.category}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E2D4F0]">{group.items}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Extracurricular & Volunteering */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {VOLUNTEERING.map((vol) => (
            <article key={vol.org} className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F472B6]">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>Leadership &amp; Service</span>
                </div>
                <span className="font-mono text-xs text-[#C084FC] tabular-nums">{vol.period}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-white">{vol.org}</h3>
              <ul className="mt-3 space-y-2">
                {vol.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E2D4F0]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F472B6]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Interactive Research Philosophy Checkpoint + Contact */}
        <div id="contact" className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#C084FC]">RESEARCH PHILOSOPHY CHECKPOINT</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-white">
              What defines credible systems research?
            </h3>
            <p className="mt-2 text-xs text-[#DCC8EE]">
              Select the guiding principle behind every paper and system in this dossier:
            </p>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setCheckpointAnswer('wrong');
                  soundEngine.playHit();
                }}
                className="w-full rounded-lg border border-[#442366] bg-[#130921] px-3.5 py-2.5 text-left text-xs font-medium text-[#FDF4FF] hover:border-[#F472B6]"
              >
                Polished visual slides without ablation or failure analysis
              </button>
              <button
                type="button"
                onClick={() => {
                  setCheckpointAnswer('correct');
                  soundEngine.playVictory();
                }}
                className="w-full rounded-lg border border-[#442366] bg-[#130921] px-3.5 py-2.5 text-left text-xs font-medium text-[#FDF4FF] hover:border-emerald-400"
              >
                Clear questions, reproducible benchmarks, empirical evidence, and explicit limitations
              </button>
              <button
                type="button"
                onClick={() => {
                  setCheckpointAnswer('wrong');
                  soundEngine.playHit();
                }}
                className="w-full rounded-lg border border-[#442366] bg-[#130921] px-3.5 py-2.5 text-left text-xs font-medium text-[#FDF4FF] hover:border-[#F472B6]"
              >
                Unverified claims with high confidence scores
              </button>
            </div>

            {checkpointAnswer !== 'idle' && (
              <div
                aria-live="polite"
                className={`mt-3 flex items-center gap-2 text-xs font-medium ${
                  checkpointAnswer === 'correct' ? 'text-emerald-300' : 'text-[#F472B6]'
                }`}
              >
                {checkpointAnswer === 'correct' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>
                  {checkpointAnswer === 'correct'
                    ? 'Evidence First verified: reproducible methods and honest limitations drive the work.'
                    : 'Not quite—try the principle centered on evidence and limitations.'}
                </span>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#442366] bg-[#1B0F2E] p-6 shadow-md lg:col-span-7">
            <p className="font-mono text-xs font-medium text-[#F472B6]">DIRECT CONTACT &amp; OFFICIAL PROFILES</p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-white">Connect with me</h3>
            <p className="mt-2 text-sm text-[#E2D4F0]">
              Open to graduate research opportunities, AI safety &amp; multi-agent collaborations, and software/ML roles.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2 text-[#FDF4FF]">
                  <Mail className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                  <a href="mailto:hridi.debanjana@gmail.com" className="font-medium hover:text-[#F472B6]">
                    hridi.debanjana@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2 text-[#FDF4FF]">
                  <Mail className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                  <a href="mailto:itshridi21@gmail.com" className="font-medium hover:text-[#F472B6]">
                    itshridi21@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2 font-mono text-xs text-[#C4A8DF] tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-[#F472B6]" aria-hidden="true" />
                  <span>+91 7682939474 · +880 1973497656</span>
                </p>
              </div>

              <div className="flex flex-wrap items-start gap-2.5">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4C2A70] bg-[#130921] px-3.5 py-2 text-xs font-semibold text-[#FDF4FF] hover:border-[#F472B6] hover:text-[#F472B6]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4C2A70] bg-[#130921] px-3.5 py-2 text-xs font-semibold text-[#FDF4FF] hover:border-[#F472B6] hover:text-[#F472B6]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.originalPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4C2A70] bg-[#130921] px-3.5 py-2 text-xs font-semibold text-[#FDF4FF] hover:border-[#F472B6] hover:text-[#F472B6]"
                >
                  <span>Original Portfolio</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.simplePortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4C2A70] bg-[#130921] px-3.5 py-2 text-xs font-semibold text-[#FDF4FF] hover:border-[#F472B6] hover:text-[#F472B6]"
                >
                  <span>Simple Portfolio</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="mt-14 border-t border-[#3D215B] pt-6">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#C4A8DF]">
          <span>© {new Date().getFullYear()} Debanjana (Hridi) Barua · Bhubaneswar, India</span>
          <span>
            <a
              href={PROFILE.links.pdfCv}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#F472B6] hover:text-white hover:underline"
            >
              Download Official PDF CV
            </a>
          </span>
        </div>
      </footer>
    </section>
  );
};
