import React, { useState } from 'react';
import { BiologyQuestion, TestCompletionResult } from '../types/sparkunit';

interface BiologyUnitTestViewProps {
  questions: BiologyQuestion[];
  onExit: () => void;
  onComplete: (result: TestCompletionResult) => void;
}

export const BiologyUnitTestView: React.FC<BiologyUnitTestViewProps> = ({
  questions,
  onExit,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedStageId, setSelectedStageId] = useState<string | null>('etc');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const q = questions[currentIdx];
  const progressPct = Math.round((q.number / q.total) * 100);
  const pickedOpt = q.options.find((o) => o.id === selectedOptionId);

  const handleSelectQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setSelectedOptionId(null);
    setChecked(false);
    setIsCorrect(false);
  };

  const handleAction = () => {
    if (checked) {
      if (currentIdx + 1 < questions.length) {
        handleSelectQuestion(currentIdx + 1);
      } else {
        const total = questions.length;
        const pct = Math.round(((10 + correctCount) / 12) * 100);
        onComplete({
          subject: 'Biology',
          unitSubtitle: 'AP Biology · Unit 2',
          unitTitle: 'Cellular Respiration',
          scorePct: pct,
          correctCount: 10 + correctCount,
          totalCount: 12,
          xpEarned: 140 + correctCount * 25,
          xpBreakdown: `140 mastery + ${correctCount * 25} lab bonus`,
          bestStreak: Math.max(2, correctCount + 1),
          badgeTitle: 'Metabolic Diagnostician',
          durationText: '6m 24s',
          summaryText:
            `Gap review complete! You verified ${correctCount} of ${total} oxidative phosphorylation and respirometry checks.`,
          targetStudySubject: 'Biology',
          modeLabel: 'Gap Review Complete',
        });
      }
      return;
    }

    if (!selectedOptionId) return;
    const ok = selectedOptionId === q.correctOptionId;
    setChecked(true);
    setIsCorrect(ok);
    if (ok) {
      setCorrectCount((c) => c + 1);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-light-surface overflow-hidden">
      {/* Focused Header */}
      <header className="w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={onExit}
              aria-label="Exit biology gap review"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                AP Biology · Pathway &amp; Lab Data Mode
              </p>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                Unit 2: Cellular Respiration Gap Review
              </h1>
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-1.5 flex-1 max-w-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                Check {q.number} of {q.total}
              </span>
              <span className="font-label text-label-sm text-light-primary tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-success transition-all duration-surface-enter"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-md shrink-0">
            <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
              biotech
            </span>
            <span>{q.concept}</span>
          </div>
        </div>
      </header>

      {/* Split Pathway / Lab Data + Diagnostic Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 6 cols: Interactive Pathway Diagram & Respirometry Table */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md animate-card-swap">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
              {q.diagramTitle}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Click a stage to inspect
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {q.stages.map((stage) => {
              const active = selectedStageId === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`text-left p-gutter-md rounded-md border-2 transition-colors flex items-center justify-between gap-gutter-md ${
                    active
                      ? 'border-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">{stage.label}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Location: {stage.location}
                    </p>
                  </div>
                  <span className="font-mono text-label-md text-light-primary tabular-nums shrink-0">
                    {stage.netAtp}
                  </span>
                </button>
              );
            })}
          </div>

          {q.labData && (
            <div className="pt-gutter-sm border-t border-light-outline-variant">
              <p className="font-label text-label-sm text-light-on-surface-variant mb-2">
                Experimental Respirometer Readings
              </p>
              <div className="overflow-x-auto rounded border border-light-outline-variant">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                      <th className="px-3 py-2 font-label text-label-sm text-light-on-surface-variant">Condition</th>
                      <th className="px-3 py-2 font-label text-label-sm text-light-on-surface-variant text-right">O₂ Uptake</th>
                      <th className="px-3 py-2 font-label text-label-sm text-light-on-surface-variant text-right">Lactate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {q.labData.map((row) => (
                      <tr key={row.condition}>
                        <td className="px-3 py-2 font-body text-body-md text-light-on-surface">{row.condition}</td>
                        <td className="px-3 py-2 font-mono text-label-md text-light-on-surface text-right tabular-nums">{row.oxygenRate}</td>
                        <td className="px-3 py-2 font-mono text-label-md text-light-on-surface text-right tabular-nums">{row.lactate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </article>

        {/* Right 6 cols: Diagnostic Question */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary">{q.bloomLabel}</span>
            <div className="flex items-center gap-1">
              {questions.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectQuestion(idx)}
                  className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                    idx === currentIdx
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-variant text-light-on-surface-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  Q{item.number}
                </button>
              ))}
            </div>
          </div>

          <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
            {q.promptQuestion}
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {q.options.map((opt) => {
              const selected = selectedOptionId === opt.id;
              const showRight = checked && opt.id === q.correctOptionId;
              const showWrong = checked && selected && opt.id !== q.correctOptionId;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={checked}
                  onClick={() => setSelectedOptionId(opt.id)}
                  className={`text-left p-gutter-md rounded border-2 border-b-4 transition-transform duration-state-change ${
                    showRight
                      ? 'border-success bg-success-container animate-option-pop'
                      : showWrong
                      ? 'border-light-error bg-light-error-container animate-wrong-shake'
                      : selected
                      ? 'border-light-primary bg-light-surface-variant animate-option-pop'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <p className="font-title text-title-md text-light-on-surface">{opt.label}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{opt.detail}</p>
                </button>
              );
            })}
          </div>

          {checked && pickedOpt && (
            <div
              role="alert"
              className={`flex items-start gap-gutter-md p-gutter-md rounded-md border ${
                isCorrect
                  ? 'bg-success-container text-on-success-container border-success animate-option-pop'
                  : 'bg-light-error-container text-light-on-error-container border-light-error animate-wrong-shake'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-lg shrink-0 mt-0.5"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                {isCorrect ? 'check_circle' : 'info'}
              </span>
              <p className="font-body text-body-md">{pickedOpt.why}</p>
            </div>
          )}

          <div className="flex items-center justify-end pt-gutter-sm">
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleAction}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change disabled:bg-light-surface-container-highest disabled:text-light-on-surface-variant disabled:cursor-not-allowed disabled:shadow-none whitespace-nowrap shrink-0"
            >
              <span>
                {checked
                  ? currentIdx + 1 < questions.length
                    ? 'Next lab check'
                    : 'Complete gap review'
                  : 'Verify pathway'}
              </span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </article>
      </main>

      <footer className="w-full py-gutter-md text-center">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Biology UI adapts to metabolic pathway mapping and experimental lab datasets
        </span>
      </footer>
    </div>
  );
};
