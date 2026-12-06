import React, { useState } from 'react';
import { GeometricBackdrop } from '../components/GeometricBackdrop';

interface StudyPlanViewProps {
  streakCount: number;
  innerDrillCompleted: boolean;
  mixedWarmupCompleted: boolean;
  assignedDrills: string[];
  onBackHome: () => void;
  onStartInnerDrill: () => void;
  onStartMixedWarmup: () => void;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  streakCount,
  innerDrillCompleted,
  mixedWarmupCompleted,
  assignedDrills,
  onBackHome,
  onStartInnerDrill,
  onStartMixedWarmup,
}) => {
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  const innerMastered = innerDrillCompleted ? 4 : 2;
  const expMastered = mixedWarmupCompleted ? 4 : 3;
  const totalMastered = 4 + expMastered + innerMastered;
  const unitScore = Math.round((totalMastered / 12) * 100);

  return (
    <div className="relative min-h-screen flex flex-col bg-light-surface overflow-hidden">
      <GeometricBackdrop variant="default" />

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
                AP Calculus AB · Unit 3
              </p>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                Derivatives &amp; Chain Rule
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md">
              <span
                className="material-symbols-outlined text-label-lg text-light-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                local_fire_department
              </span>
              <span className="tabular-nums">{streakCount} streak</span>
            </div>

            <div className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
              <span
                className="material-symbols-outlined text-label-lg text-success"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>{totalMastered} / 12 mastered</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Hero Summary & Concept Mastery Strip */}
        <section className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Your personalized study plan
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                {unitScore === 100
                  ? 'You cleared every gap in Unit 3 and reached 100% unit mastery across all Chain Rule concepts.'
                  : 'You nailed Product Rule and Exponential derivatives. Spend 6 minutes on inner derivatives below to reach 100% unit mastery.'}
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                Unit score: {unitScore}%
              </span>
            </div>
          </div>

          {/* Concept Mastery Breakdown Card */}
          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {/* Concept 1 */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    Product Rule
                  </span>
                  <span className="font-label text-label-sm text-success tabular-nums">
                    4 / 4
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div className="h-full rounded-full bg-success animate-bar-grow" style={{ width: '100%' }} />
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Mastered
                </span>
              </div>

              {/* Concept 2 */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    Exponential &amp; Chain
                  </span>
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      mixedWarmupCompleted ? 'text-success' : 'text-light-primary'
                    }`}
                  >
                    {expMastered} / 4
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div
                    className={`h-full rounded-full animate-bar-grow ${
                      mixedWarmupCompleted ? 'bg-success' : 'bg-light-primary'
                    }`}
                    style={{ width: `${(expMastered / 4) * 100}%` }}
                  />
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {mixedWarmupCompleted ? 'Mastered' : '1 quick review'}
                </span>
              </div>

              {/* Concept 3 */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    Inner Derivatives
                  </span>
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      innerDrillCompleted ? 'text-success' : 'text-light-secondary'
                    }`}
                  >
                    {innerMastered} / 4
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div
                    className={`h-full rounded-full animate-bar-grow ${
                      innerDrillCompleted ? 'bg-success' : 'bg-light-secondary-container'
                    }`}
                    style={{ width: `${(innerMastered / 4) * 100}%` }}
                  />
                </div>
                <span
                  className={`font-label text-label-sm ${
                    innerDrillCompleted ? 'text-success' : 'text-light-secondary'
                  }`}
                >
                  {innerDrillCompleted ? 'Gap closed' : 'Top focus area'}
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Teacher-Assigned Drills Banner (if any) */}
        {assignedDrills.length > 0 && (
          <section className="bg-light-surface-container-lowest border-2 border-light-secondary rounded-md p-gutter-md flex items-center justify-between gap-gutter-md flex-wrap">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                school
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                Teacher assigned follow-up: <strong>{assignedDrills.join(', ')}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={onStartInnerDrill}
              className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0"
            >
              Launch now →
            </button>
          </section>
        )}

        {/* Recommended Study Actions */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md flex-wrap">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Recommended for you
            </h3>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              3 targeted steps · ~11 min total
            </span>
          </div>

          {/* Recommendation 1: Priority Drill */}
          <article className="bg-light-surface-container-lowest border border-light-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <span className="inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    <span
                      className="material-symbols-outlined text-label-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      bolt
                    </span>
                    Highest impact
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    Chain Rule · ~4 min
                  </span>
                </div>
                <h4 className="font-title text-title-lg text-light-on-surface">
                  Targeted drill: Multiply by the inner derivative
                </h4>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                  On 2 questions, you differentiated the outer power cleanly but skipped multiplying by du/dx. Practice 4 bite-sized problems until it sticks.
                </p>
              </div>

              <button
                type="button"
                onClick={onStartInnerDrill}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 shrink-0 whitespace-nowrap"
              >
                <span>{innerDrillCompleted ? 'Replay 4-question drill' : 'Start 4-question drill'}</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>

          {/* Recommendation 2: Interactive Worked Example */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm">
                    Worked example
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    Visual breakdown · ~2 min
                  </span>
                </div>
                <h4 className="font-title text-title-lg text-light-on-surface">
                  Review missed question #4 step by step
                </h4>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                  See how the outer power and inner expression peel apart in{' '}
                  <code className="font-mono text-mono-md text-light-on-surface">
                    f(x) = (3x² + 1)⁴
                  </code>
                  .
                </p>
              </div>

              <button
                type="button"
                aria-expanded={walkthroughOpen}
                onClick={() => setWalkthroughOpen((o) => !o)}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 shrink-0 whitespace-nowrap"
              >
                <span>{walkthroughOpen ? 'Hide walkthrough' : 'View walkthrough'}</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  {walkthroughOpen ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>

            {walkthroughOpen && (
              <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant animate-spark-enter">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                  <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-primary">
                      Step 1 · Outer layer
                    </span>
                    <code className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      4(3x² + 1)³
                    </code>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Bring down the 4 and keep the inside unchanged.
                    </p>
                  </div>
                  <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">
                      Step 2 · Inner layer
                    </span>
                    <code className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      d/dx(3x² + 1) = 6x
                    </code>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Differentiate the inside expression on its own.
                    </p>
                  </div>
                  <div className="p-gutter-md rounded-md bg-success-container flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-success-container">
                      Step 3 · Multiply
                    </span>
                    <code className="font-mono text-mono-md text-on-success-container tabular-nums">
                      24x(3x² + 1)³
                    </code>
                    <p className="font-body text-body-md text-on-success-container">
                      Combine 4 · 6x to get the final derivative.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Recommendation 3: Mixed Retention Warmup */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm flex-wrap">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm">
                  Mixed warmup
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  Exponential &amp; Product · ~5 min
                </span>
              </div>
              <h4 className="font-title text-title-lg text-light-on-surface">
                Keep your {streakCount}-streak sharp before Friday
              </h4>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                A quick 3-question mix combining exponential rules and trigonometric derivatives so nothing gets rusty.
              </p>
            </div>

            <button
              type="button"
              onClick={onStartMixedWarmup}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 shrink-0 whitespace-nowrap"
            >
              <span>{mixedWarmupCompleted ? 'Practice again' : 'Practice mix'}</span>
            </button>
          </article>
        </section>
      </main>
    </div>
  );
};
