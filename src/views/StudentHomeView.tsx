import React, { useState } from 'react';
import { AppView, SubjectCardData, SubjectKey } from '../types/sparkunit';
import { GeometricBackdrop } from '../components/GeometricBackdrop';

interface StudentHomeViewProps {
  subjects: SubjectCardData[];
  streakDays: number;
  xpTotal: number;
  assignedDrills: string[];
  onLaunchSubject: (subject: SubjectKey, view: AppView) => void;
  onOpenStudyPlan: () => void;
}

export const StudentHomeView: React.FC<StudentHomeViewProps> = ({
  subjects,
  streakDays,
  xpTotal,
  assignedDrills,
  onLaunchSubject,
  onOpenStudyPlan,
}) => {
  const [joinCode, setJoinCode] = useState('482-910');
  const [joiningText, setJoiningText] = useState<string | null>(null);
  const [joinError, setJoinError] = useState<string | null>(null);

  const handleJoinSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const normalized = joinCode.trim().replace(/\s+/g, '');
    const matched = subjects.find((s) => s.joinCode === normalized);

    if (matched) {
      setJoinError(null);
      setJoiningText(`Joining ${matched.key === 'Mathematics' ? 'Unit 3' : matched.key}...`);
      setTimeout(() => {
        setJoiningText(null);
        onLaunchSubject(matched.key, matched.targetView);
      }, 450);
    } else if (normalized.length >= 6) {
      // Fallback: launch Unit 3 Math with a helpful note or show code hint
      setJoinError(null);
      setJoiningText('Joining Unit 3...');
      setTimeout(() => {
        setJoiningText(null);
        onLaunchSubject('Mathematics', 'math-test');
      }, 450);
    } else {
      setJoinError('Enter a 6-digit code such as 482-910 (Math), 510-382 (History), or 304-719 (Spanish).');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-light-surface overflow-hidden">
      <GeometricBackdrop variant="default" />

      {/* Student Global Header */}
      <header className="relative z-10 w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg flex-wrap">
          <div className="flex items-center gap-gutter-md">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary shrink-0">
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                bolt
              </span>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                SparkUnit · Grade 11
              </p>
              <h1 className="font-title text-title-md text-light-on-surface">
                Welcome back, Nia
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm flex-wrap">
            <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md">
              <span
                className="material-symbols-outlined text-label-lg text-light-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                local_fire_department
              </span>
              <span className="tabular-nums">{streakDays} day streak</span>
            </div>
            <div className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-md tabular-nums">
              <span
                className="material-symbols-outlined text-label-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                stars
              </span>
              <span>{xpTotal.toLocaleString()} XP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main All-Subjects Hub */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Join Test by Code Banner */}
        <section className="bg-light-surface-container-lowest border-2 border-light-primary border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Join a live unit test
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Enter the 6-digit code from your teacher to open the test in its subject-tailored workspace.
              </p>
            </div>
            <form onSubmit={handleJoinSubmit} className="flex items-center gap-gutter-sm shrink-0">
              <input
                id="join-code-input"
                type="text"
                value={joinCode}
                onChange={(e) => {
                  setJoinCode(e.target.value);
                  setJoinError(null);
                }}
                aria-label="Class join code"
                className="w-36 px-gutter-md py-3 rounded border-2 border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md text-light-on-surface text-center tabular-nums focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
              <button
                id="join-now-btn"
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <span id="join-now-label">{joiningText ?? 'Join test'}</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </form>
          </div>
          {joinError && (
            <p className="font-label text-label-sm text-light-error" role="alert">
              {joinError}
            </p>
          )}
        </section>

        {/* Teacher Assigned Follow-Up Alert (only appears if Teacher assigned a drill) */}
        {assignedDrills.length > 0 && (
          <section className="bg-accent-sun/25 border-2 border-light-secondary border-b-4 rounded-lg p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md animate-spark-enter">
            <div className="flex items-center gap-gutter-md">
              <span
                className="material-symbols-outlined text-headline-md text-light-secondary shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                assignment_turned_in
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  New follow-up from your teacher: {assignedDrills[assignedDrills.length - 1]}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Ready in your personalized study plan to boost your Unit 3 mastery.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenStudyPlan}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-95 transition-transform whitespace-nowrap shrink-0"
            >
              <span>Open study plan</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </section>
        )}

        {/* All Subjects Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md flex-wrap">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Your subjects ({subjects.length})
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Each subject adapts its test UI to its question types
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {subjects.map((subj) => (
              <article
                key={subj.key}
                className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full ${subj.badgeBgClass} ${subj.badgeTextClass} font-label text-label-sm`}
                    >
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        {subj.badgeIcon}
                      </span>
                      {subj.badgeLabel}
                    </span>
                    <span
                      className={`font-label text-label-sm ${subj.statusColorClass} tabular-nums`}
                    >
                      {subj.statusText}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {subj.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {subj.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`font-label text-label-md tabular-nums ${
                        subj.mastery >= 90 ? 'text-success' : 'text-light-on-surface-variant'
                      }`}
                    >
                      Mastery: {subj.mastery}%
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant/75 tabular-nums">
                      Code {subj.joinCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchSubject(subj.key, subj.targetView)}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-3 rounded font-label text-label-lg active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                      subj.isPrimaryAction
                        ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span>{subj.buttonLabel}</span>
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
