import React, { useState } from 'react';
import { GeometricBackdrop } from '../components/GeometricBackdrop';
import { TestCompletionResult } from '../types/sparkunit';

interface ScoreCelebrationViewProps {
  result: TestCompletionResult;
  onBackHome: () => void;
  onViewStudyPlan: () => void;
}

export const ScoreCelebrationView: React.FC<ScoreCelebrationViewProps> = ({
  result,
  onBackHome,
  onViewStudyPlan,
}) => {
  const [replayKey, setReplayKey] = useState(0);

  const circumference = 339.292;
  const targetOffset = Number((circumference * (1 - result.scorePct / 100)).toFixed(3));

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-light-surface overflow-hidden">
      <GeometricBackdrop variant="celebration" />

      {/* Focused Task-Flow Header */}
      <header className="relative z-10 w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to unit overview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {result.unitSubtitle}
              </p>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                {result.unitTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <div className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
              <span
                className="material-symbols-outlined text-label-lg text-success"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                task_alt
              </span>
              <span>{result.modeLabel ?? `${result.totalCount} / ${result.totalCount} answered`}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Celebration Stage */}
      <main className="relative z-10 flex-1 w-full max-w-2xl mx-auto px-page-margin py-gutter-xl flex flex-col justify-center">
        <article className="w-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-lg">
          {/* Animated Score Ring & Confetti Sparkles */}
          <div key={replayKey} className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-40 h-40" viewBox="0 0 160 160" aria-hidden="true">
              <circle
                cx="24"
                cy="34"
                r="5"
                className="fill-light-secondary-container animate-confetti-pop"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
              <rect
                x="132"
                y="26"
                width="9"
                height="9"
                rx="2"
                transform="rotate(24 136 30)"
                className="fill-light-primary animate-confetti-pop"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
              <circle
                cx="140"
                cy="116"
                r="4"
                className="fill-success animate-confetti-pop"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
              <rect
                x="18"
                y="114"
                width="8"
                height="8"
                rx="4"
                className="fill-light-primary-container animate-confetti-pop"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
              <path
                d="M80 6 L84 14 L92 16 L84 18 L80 26 L76 18 L68 16 L76 14 Z"
                className="fill-light-secondary-container animate-confetti-pop"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />

              {/* Progress Ring Track */}
              <circle
                cx="80"
                cy="80"
                r="54"
                fill="none"
                strokeWidth="12"
                className="stroke-light-surface-container-high"
              />
              {/* Progress Ring Fill */}
              <circle
                cx="80"
                cy="80"
                r="54"
                fill="none"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={targetOffset}
                transform="rotate(-90 80 80)"
                stroke="currentColor"
                className="text-light-primary animate-ring-fill"
                style={
                  {
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    '--target-dashoffset': `${targetOffset}`,
                  } as React.CSSProperties
                }
              />
            </svg>

            {/* Center Score Readout */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-display-lg text-light-on-surface tabular-nums">
                {result.scorePct}%
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {result.correctCount} of {result.totalCount}
              </span>
            </div>
          </div>

          {/* Celebration Headline & Copy */}
          <div className="flex flex-col items-center gap-gutter-sm max-w-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {result.unitSubtitle.includes('Unit')
                ? `${result.unitSubtitle.split('·').pop()?.trim()} complete!`
                : 'Assessment complete!'}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {result.summaryText}
            </p>
          </div>

          {/* Reward Trio */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <div className="p-gutter-md rounded-md bg-accent-sun border border-light-secondary border-b-2 flex flex-col items-center gap-1 animate-badge-float">
              <span
                className="material-symbols-outlined text-headline-md text-on-accent-sun"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                stars
              </span>
              <span className="font-title text-title-lg text-on-accent-sun tabular-nums">
                +{result.xpEarned} XP
              </span>
              <span className="font-label text-label-sm text-on-accent-sun">
                {result.xpBreakdown}
              </span>
            </div>

            <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col items-center gap-1 animate-badge-float">
              <span
                className="material-symbols-outlined text-headline-md text-light-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                local_fire_department
              </span>
              <span className="font-title text-title-lg text-light-on-surface tabular-nums">
                {result.bestStreak} streak
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Best run in unit
              </span>
            </div>

            <div className="p-gutter-md rounded-md bg-success-container border border-success flex flex-col items-center gap-1 animate-badge-float">
              <span
                className="material-symbols-outlined text-headline-md text-success"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                workspace_premium
              </span>
              <span className="font-title text-title-lg text-on-success-container">
                New badge
              </span>
              <span className="font-label text-label-sm text-on-success-container">
                {result.badgeTitle}
              </span>
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="w-full pt-gutter-sm flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">
                celebration
              </span>
              <span>Replay celebration</span>
            </button>

            <button
              type="button"
              onClick={onViewStudyPlan}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span>View study plan</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </article>
      </main>

      <footer className="relative z-10 w-full py-gutter-md text-center">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Your results were shared with your teacher · Completed in {result.durationText}
        </span>
      </footer>
    </div>
  );
};
