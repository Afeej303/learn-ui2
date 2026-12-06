import React, { useState } from 'react';
import { HistorySourceQuestion, TestCompletionResult } from '../types/sparkunit';

interface HistoryUnitTestViewProps {
  questions: HistorySourceQuestion[];
  onExit: () => void;
  onComplete: (result: TestCompletionResult) => void;
}

export const HistoryUnitTestView: React.FC<HistoryUnitTestViewProps> = ({
  questions,
  onExit,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedQuote, setPickedQuote] = useState<number | null>(null);
  const [timelineOrder, setTimelineOrder] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const q = questions[currentIdx];
  const progressPct = Math.round((q.number / q.total) * 100);

  const handleSelectQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setPickedQuote(null);
    setTimelineOrder([]);
    setChecked(false);
    setIsCorrect(false);
  };

  const canCheck =
    checked ||
    (q.mode === 'source'
      ? pickedQuote !== null
      : timelineOrder.length === (q.timelineEvents?.length ?? 3));

  const handleAction = () => {
    if (checked) {
      if (currentIdx + 1 < questions.length) {
        handleSelectQuestion(currentIdx + 1);
      } else {
        const finalCorrect = Math.min(8, 5 + correctCount);
        const pct = Math.round((finalCorrect / 8) * 100);
        onComplete({
          subject: 'History',
          unitSubtitle: 'World History · Unit 5',
          unitTitle: 'Industrial Revolution',
          scorePct: pct,
          correctCount: finalCorrect,
          totalCount: 8,
          xpEarned: finalCorrect * 22,
          xpBreakdown: `${finalCorrect * 18} base + 32 source bonus`,
          bestStreak: Math.max(2, correctCount),
          badgeTitle: 'Primary Source Sleuth',
          durationText: '9m 18s',
          summaryText:
            'You connected 19th-century factory testimonies and urban health reports directly to Parliament reforms.',
          targetStudySubject: 'History',
          modeLabel: '8 / 8 answered',
        });
      }
      return;
    }

    let ok = false;
    if (q.mode === 'source') {
      ok = pickedQuote === q.correctQuoteIdx;
    } else if (q.correctTimelineOrder) {
      ok =
        timelineOrder.length === q.correctTimelineOrder.length &&
        timelineOrder.every((id, i) => id === q.correctTimelineOrder![i]);
    }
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
              aria-label="Exit history check"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                World History · Primary Source Mode
              </p>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                Unit 5: Industrial Revolution
              </h1>
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-1.5 flex-1 max-w-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                Question {q.number} of {q.total}
              </span>
              <span className="font-label text-label-sm text-light-primary tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md">
              <span
                className="material-symbols-outlined text-label-lg text-light-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                history_edu
              </span>
              <span>{q.mode === 'source' ? 'Source Analysis' : 'Timeline Builder'}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Split Primary-Source + Evidence/Timeline Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 6 cols: Primary Source Excerpt or Timeline Cards */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md animate-card-swap">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <span className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">
              {q.sourceMeta}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {q.sourceOrg}
            </span>
          </div>

          <h2 className="font-headline text-headline-md text-light-on-surface">
            {q.sourceTitle}
          </h2>

          {q.mode === 'source' && q.quotes && (
            <div className="flex flex-col gap-gutter-sm font-body text-body-lg text-light-on-surface leading-relaxed">
              {q.quotes.map((quote, idx) => {
                const selected = pickedQuote === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={checked}
                    onClick={() => {
                      setPickedQuote(idx);
                      setChecked(false);
                    }}
                    className={`text-left p-gutter-md rounded-md border-2 transition-colors duration-state-change ${
                      selected
                        ? 'border-light-primary bg-light-surface-variant animate-option-pop'
                        : 'border-light-outline-variant bg-light-surface-container-low/50 hover:border-light-primary'
                    }`}
                  >
                    <span>{quote}</span>
                  </button>
                );
              })}
            </div>
          )}

          {q.mode === 'timeline' && q.timelineEvents && (
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Tap events in chronological order to add them to your timeline:
              </p>
              {q.timelineEvents.map((ev) => {
                const used = timelineOrder.includes(ev.id);
                return (
                  <button
                    key={ev.id}
                    type="button"
                    disabled={checked || used}
                    onClick={() => setTimelineOrder((prev) => [...prev, ev.id])}
                    className={`text-left p-gutter-md rounded-md border-2 border-b-4 flex items-center justify-between gap-gutter-md transition-transform duration-state-change ${
                      used
                        ? 'border-light-outline-variant bg-light-surface-container opacity-45 cursor-not-allowed'
                        : 'border-light-outline-variant bg-light-surface-container-low/50 hover:border-light-primary hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-md">
                      <span className="px-2.5 py-1 rounded bg-accent-sun text-on-accent-sun font-mono text-label-md tabular-nums shrink-0">
                        {ev.year}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        {ev.label}
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-light-primary shrink-0">
                      {used ? 'Placed' : 'Place'}
                    </span>
                  </button>
                );
              })}
              {!checked && timelineOrder.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTimelineOrder([])}
                  className="self-start font-label text-label-sm text-light-primary hover:underline pt-1"
                >
                  Reset timeline order
                </button>
              )}
            </div>
          )}
        </article>

        {/* Right 6 cols: Evidence-Claim Question */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <span className="font-label text-label-sm text-light-secondary">
              {q.bloomLabel}
            </span>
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

          <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
            {q.questionStem}
          </h3>

          {q.mode === 'source' ? (
            <div
              className={`p-gutter-md rounded-md border-2 ${
                pickedQuote !== null
                  ? 'border-solid border-light-primary bg-light-surface-container-lowest'
                  : 'border-dashed border-light-outline-variant bg-light-surface-container-low'
              }`}
            >
              <p
                className={`font-body text-body-md ${
                  pickedQuote !== null ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                }`}
              >
                {pickedQuote !== null && q.quotes
                  ? q.quotes[pickedQuote]
                  : 'Click a highlighted passage on the left to cite it as your evidence...'}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              {[0, 1, 2].map((slotIdx) => {
                const evId = timelineOrder[slotIdx];
                const ev = q.timelineEvents?.find((e) => e.id === evId);
                return (
                  <div
                    key={slotIdx}
                    className={`p-gutter-md rounded-md border-2 flex items-center gap-gutter-md ${
                      ev
                        ? 'border-solid border-light-primary bg-light-surface-container-lowest'
                        : 'border-dashed border-light-outline-variant bg-light-surface-container-low'
                    }`}
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-light-surface-container text-light-on-surface font-label text-label-md shrink-0">
                      {slotIdx + 1}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {ev ? `${ev.year} · ${ev.label}` : 'Select an event from the left...'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Feedback Banner */}
          {checked && (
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
              <p className="font-body text-body-md">
                {isCorrect ? q.successFeedback : q.errorFeedback}
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleAction}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change disabled:bg-light-surface-container-highest disabled:text-light-on-surface-variant disabled:cursor-not-allowed disabled:shadow-none whitespace-nowrap shrink-0"
            >
              <span>
                {checked
                  ? currentIdx + 1 < questions.length
                    ? 'Next source'
                    : 'Finish Unit 5'
                  : q.mode === 'source'
                  ? 'Cite & check'
                  : 'Verify timeline'}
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
          History UI adapts to primary-source evidence and chronological reasoning
        </span>
      </footer>
    </div>
  );
};
