import React, { useEffect, useState } from 'react';
import { GeometricBackdrop } from '../components/GeometricBackdrop';
import { MathQuestion, TestCompletionResult } from '../types/sparkunit';

interface MathUnitTestViewProps {
  questions: MathQuestion[];
  unitSubtitle: string;
  unitTitle: string;
  initialStreak: number;
  isDrillMode?: boolean;
  onExit: () => void;
  onComplete: (result: TestCompletionResult) => void;
}

export const MathUnitTestView: React.FC<MathUnitTestViewProps> = ({
  questions,
  unitSubtitle,
  unitTitle,
  initialStreak,
  isDrillMode = false,
  onExit,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [applyValue, setApplyValue] = useState('');
  const [chosenSequence, setChosenSequence] = useState<string[]>([]);
  const [selectedEvalLine, setSelectedEvalLine] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [streak, setStreak] = useState(initialStreak);
  const [bestStreak, setBestStreak] = useState(initialStreak);
  const [streakAnimating, setStreakAnimating] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [timerRemaining, setTimerRemaining] = useState(14 * 60 + 20);

  const q = questions[currentIdx];

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsElapsed((s) => s + 1);
      setTimerRemaining((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const resetQuestionState = (nextIdx: number) => {
    setCurrentIdx(nextIdx);
    setSelectedIndex(null);
    setApplyValue('');
    setChosenSequence([]);
    setSelectedEvalLine(null);
    setChecked(false);
    setIsCorrect(false);
    setFeedbackText('');
    setHintOpen(false);
  };

  const canCheck = (() => {
    if (checked) return true;
    if (q.type === 'mcq') return selectedIndex !== null;
    if (q.type === 'apply') return applyValue.trim().length > 0;
    if (q.type === 'analyze') return chosenSequence.length === (q.sequencePool?.length ?? 3);
    if (q.type === 'evaluate') return selectedEvalLine !== null;
    return false;
  })();

  const handleCheck = () => {
    if (checked) {
      if (currentIdx + 1 < questions.length) {
        resetQuestionState(currentIdx + 1);
      } else {
        const total = isDrillMode ? questions.length : 12;
        const baseCorrect = isDrillMode ? correctCount : Math.min(12, 6 + correctCount);
        const pct = Math.round((baseCorrect / total) * 100);
        const mins = Math.floor(secondsElapsed / 60);
        const secs = secondsElapsed % 60;
        const durationText = mins > 0 ? `${mins}m ${secs}s` : `11m 42s`;

        onComplete({
          subject: 'Mathematics',
          unitSubtitle,
          unitTitle,
          scorePct: pct,
          correctCount: baseCorrect,
          totalCount: total,
          xpEarned: baseCorrect * 20,
          xpBreakdown: `${baseCorrect * 15} base + ${bestStreak * 10} bonus`,
          bestStreak,
          badgeTitle: isDrillMode ? 'Inner Derivative Ace' : 'Chain Rule Explorer',
          durationText,
          summaryText:
            pct >= 85
              ? `Outstanding accuracy—you cleared ${baseCorrect} of ${total} questions with a ${bestStreak}-question streak!`
              : `Solid work—you mastered Product Rule and earned a ${bestStreak}-question streak bonus. Ready to close the remaining gaps?`,
          targetStudySubject: 'Mathematics',
          modeLabel: `${total} / ${total} answered`,
        });
      }
      return;
    }

    let ok = false;
    let why = '';

    if (q.type === 'mcq' && q.options && selectedIndex !== null) {
      ok = selectedIndex === q.correctIndex;
      why = q.options[selectedIndex].why;
    } else if (q.type === 'apply') {
      ok = applyValue.trim() === (q.correctAnswer ?? '');
      why = ok ? q.successWhy ?? 'Correct!' : q.errorWhy ?? 'Try reviewing the steps.';
    } else if (q.type === 'analyze' && q.correctOrder) {
      ok =
        chosenSequence.length === q.correctOrder.length &&
        chosenSequence.every((id, i) => id === q.correctOrder![i]);
      why = ok ? q.successWhy ?? 'Clean breakdown!' : q.errorWhy ?? 'Check your step sequence.';
    } else if (q.type === 'evaluate') {
      ok = selectedEvalLine === q.correctLine;
      why = ok ? q.successWhy ?? 'Sharp eye!' : q.errorWhy ?? 'Inspect that worked line closely.';
    }

    setChecked(true);
    setIsCorrect(ok);
    setFeedbackText(why);
    setHintOpen(false);

    if (ok) {
      setCorrectCount((c) => c + 1);
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
      setStreakAnimating(true);
      window.setTimeout(() => setStreakAnimating(false), 320);
    } else {
      setStreak(0);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (q.type === 'mcq' && !checked && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (q.options && idx < q.options.length) {
          setSelectedIndex(idx);
        }
      } else if (
        e.key === 'Enter' &&
        canCheck &&
        (document.activeElement?.tagName ?? '') !== 'BUTTON'
      ) {
        handleCheck();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const bloomTabs = [
    { idx: 0, label: 'Understand · MCQ' },
    { idx: 1, label: 'Apply · Solve' },
    { idx: 2, label: 'Analyze · Sequence' },
    { idx: 3, label: 'Evaluate · Spot Error' },
  ];

  const isFlagged = !!flaggedIds[q.id];
  const progressRatio = (currentIdx + 1) / questions.length;
  const displayNumber = isDrillMode ? currentIdx + 1 : q.number;
  const displayTotal = isDrillMode ? questions.length : q.total;
  const displayPct = Math.round((displayNumber / displayTotal) * 100);

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-light-surface overflow-hidden">
      <GeometricBackdrop variant="test" />

      {/* Focused Task-Flow Header */}
      <header className="relative z-10 w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={onExit}
              aria-label="Exit unit check"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {unitSubtitle}
              </p>
              <h1 className="font-headline text-title-md text-light-on-surface truncate">
                {unitTitle}
              </h1>
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-1.5 flex-1 max-w-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                Question {displayNumber} of {displayTotal}
              </span>
              <span className="font-label text-label-sm text-light-primary tabular-nums">
                {displayPct}%
              </span>
            </div>
            <div
              className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden"
              role="progressbar"
              aria-valuenow={displayPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Unit test progress"
            >
              <div
                className="h-full rounded-full bg-light-primary transition-transform duration-surface-enter ease-surface-enter origin-left"
                style={{ transform: `scaleX(${isDrillMode ? progressRatio : displayNumber / displayTotal})` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <div
              className={`inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md ${
                streakAnimating ? 'animate-streak-pop' : ''
              }`}
            >
              <span
                className="material-symbols-outlined text-label-lg text-light-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                local_fire_department
              </span>
              <span className="tabular-nums">{streak} streak</span>
            </div>

            <div className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-mono text-label-md tabular-nums">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                schedule
              </span>
              <span>{formatClock(timerRemaining)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Focused Question Stage */}
      <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-page-margin py-gutter-xl flex flex-col justify-center gap-gutter-lg">
        <article
          key={q.id}
          className="w-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg animate-card-swap"
        >
          {/* Card Top Meta Row: Bloom's Switcher & Flag */}
          <div className="flex items-center justify-between gap-gutter-md flex-wrap">
            {!isDrillMode ? (
              <div
                className="flex items-center gap-gutter-xs flex-wrap"
                role="tablist"
                aria-label="Bloom's taxonomy question type"
              >
                {questions.map((item, idx) => {
                  const tabLabel =
                    idx < bloomTabs.length
                      ? bloomTabs[idx].label
                      : `Q${item.number} · ${item.type.toUpperCase()}`;
                  const active = idx === currentIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => resetQuestionState(idx)}
                      className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full font-label text-label-sm active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-variant text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      <span>{tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center gap-gutter-xs">
                {questions.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => resetQuestionState(idx)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${
                      idx === currentIdx
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-variant text-light-on-surface-variant hover:bg-light-surface-container-high'
                    }`}
                  >
                    Drill Q{idx + 1}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              aria-pressed={isFlagged}
              onClick={() =>
                setFlaggedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
              }
              className={`inline-flex items-center justify-center gap-gutter-xs px-3 py-1.5 rounded border bg-light-surface-container-lowest font-label text-label-md hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 ${
                isFlagged
                  ? 'border-light-secondary text-light-secondary'
                  : 'border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span
                className="material-symbols-outlined text-label-lg"
                style={{ fontVariationSettings: isFlagged ? "'FILL' 1" : "'FILL' 0" }}
                aria-hidden="true"
              >
                flag
              </span>
              <span>{isFlagged ? 'Flagged' : 'Flag for review'}</span>
            </button>
          </div>

          {/* Question Stem & Equation */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">
                <span>{q.concept}</span>
              </span>
              <span className="font-label text-label-sm text-light-secondary">
                {q.bloomLabel}
              </span>
            </div>

            <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
              {q.stem}
            </h2>

            {q.equation && (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
                <code className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {q.equation}
                </code>
                <span className="font-label text-label-sm text-light-on-surface-variant hidden sm:inline whitespace-nowrap shrink-0">
                  {q.typeLabel}
                </span>
              </div>
            )}
          </div>

          {/* 1. MCQ */}
          {q.type === 'mcq' && q.options && (
            <div className="grid grid-cols-1 gap-gutter-md" role="radiogroup" aria-label="Answer choices">
              {q.options.map((opt, idx) => {
                const isSelected = selectedIndex === idx;
                const showCorrect = checked && idx === q.correctIndex;
                const showWrong = checked && isSelected && idx !== q.correctIndex;

                let tileClass =
                  'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary hover:bg-light-surface-container-low';
                let badgeClass = 'bg-light-surface-container text-light-on-surface';

                if (showCorrect) {
                  tileClass = 'border-success bg-success-container animate-option-pop';
                  badgeClass = 'bg-success text-on-success';
                } else if (showWrong) {
                  tileClass = 'border-light-error bg-light-error-container animate-wrong-shake';
                  badgeClass = 'bg-light-error text-light-on-error';
                } else if (isSelected) {
                  tileClass =
                    'border-light-primary bg-light-surface-variant ring-2 ring-light-primary animate-option-pop';
                  badgeClass = 'bg-light-primary text-light-on-primary';
                }

                return (
                  <div
                    key={opt.letter}
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => !checked && setSelectedIndex(idx)}
                    onKeyDown={(e) => {
                      if (!checked && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setSelectedIndex(idx);
                      }
                    }}
                    className={`flex items-center gap-gutter-md border-2 border-b-4 rounded p-gutter-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${tileClass}`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-sm font-label text-label-lg shrink-0 ${badgeClass}`}
                    >
                      {opt.letter}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {opt.text}
                      </p>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant hidden sm:inline tabular-nums">
                      Key {idx + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. APPLY */}
          {q.type === 'apply' && (
            <div className="flex flex-col gap-gutter-md">
              <label htmlFor="apply-input" className="font-label text-label-md text-light-on-surface-variant">
                {q.promptLabel ?? "Enter your exact numerical value:"}
              </label>
              <div className="flex items-center gap-gutter-md flex-wrap">
                <span className="font-mono text-mono-md text-light-on-surface">
                  {q.inputPrefix ?? 'Answer ='}
                </span>
                <input
                  id="apply-input"
                  type="text"
                  inputMode="numeric"
                  disabled={checked}
                  value={applyValue}
                  onChange={(e) => setApplyValue(e.target.value)}
                  placeholder={q.inputPlaceholder ?? 'e.g. 54'}
                  className={`w-44 px-gutter-md py-3 rounded border-2 border-b-4 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary ${
                    checked
                      ? isCorrect
                        ? 'border-success bg-success-container animate-option-pop'
                        : 'border-light-error bg-light-error-container animate-wrong-shake'
                      : 'border-light-outline-variant bg-light-surface-container-lowest focus:border-light-primary'
                  }`}
                />
              </div>
            </div>
          )}

          {/* 3. ANALYZE */}
          {q.type === 'analyze' && q.sequencePool && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-label text-label-md text-light-on-surface-variant">
                Click the steps in order (1 → 2 → 3) to build the derivation:
              </p>
              <div className="grid grid-cols-1 gap-gutter-sm">
                {[0, 1, 2].map((slotIdx) => {
                  const chosenId = chosenSequence[slotIdx];
                  const stepObj = q.sequencePool!.find((s) => s.id === chosenId);
                  let slotClasses =
                    'border-dashed border-light-outline-variant bg-light-surface-container-low';
                  if (checked) {
                    slotClasses = isCorrect
                      ? 'border-solid border-success bg-success-container animate-option-pop'
                      : 'border-solid border-light-error bg-light-error-container animate-wrong-shake';
                  } else if (stepObj) {
                    slotClasses =
                      'border-solid border-light-primary bg-light-surface-container-lowest animate-option-pop';
                  }
                  return (
                    <div
                      key={slotIdx}
                      className={`flex items-center gap-gutter-md px-gutter-md py-3 rounded border-2 ${slotClasses}`}
                    >
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-light-surface-container text-light-on-surface-variant font-label text-label-md shrink-0">
                        {slotIdx + 1}
                      </span>
                      <span
                        className={`font-mono text-mono-md ${
                          stepObj ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {stepObj ? stepObj.text : 'Click a step below...'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-xs">
                {q.sequencePool.map((step) => {
                  const used = chosenSequence.includes(step.id);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      disabled={checked || used}
                      onClick={() => setChosenSequence((prev) => [...prev, step.id])}
                      className={`text-left flex items-center justify-between gap-gutter-md bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded p-gutter-md hover:border-light-primary hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-state-change ease-state-change ${
                        used ? 'opacity-40 cursor-not-allowed' : ''
                      }`}
                    >
                      <code className="font-mono text-mono-md text-light-on-surface">
                        {step.text}
                      </code>
                      <span className="font-label text-label-sm text-light-primary whitespace-nowrap shrink-0">
                        {used ? 'Added' : 'Add'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {!checked && (
                <button
                  type="button"
                  onClick={() => setChosenSequence([])}
                  className="self-start font-label text-label-sm text-light-primary hover:underline"
                >
                  Reset step order
                </button>
              )}
            </div>
          )}

          {/* 4. EVALUATE */}
          {q.type === 'evaluate' && q.evalLines && (
            <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="Worked solution lines">
              {q.evalLines.map((lineText, idx) => {
                const isSelected = selectedEvalLine === idx;
                const showCorrect = checked && idx === q.correctLine;
                const showWrong = checked && isSelected && idx !== q.correctLine;

                let lineClass =
                  'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary';
                let badgeClass = 'bg-light-surface-container text-light-on-surface';

                if (showCorrect) {
                  lineClass = 'border-success bg-success-container animate-option-pop';
                  badgeClass = 'bg-success text-on-success';
                } else if (showWrong) {
                  lineClass = 'border-light-error bg-light-error-container animate-wrong-shake';
                  badgeClass = 'bg-light-error text-light-on-error';
                } else if (isSelected) {
                  lineClass =
                    'border-light-primary bg-light-surface-variant ring-2 ring-light-primary animate-option-pop';
                  badgeClass = 'bg-light-primary text-light-on-primary';
                }

                return (
                  <div
                    key={idx}
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => !checked && setSelectedEvalLine(idx)}
                    onKeyDown={(e) => {
                      if (!checked && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setSelectedEvalLine(idx);
                      }
                    }}
                    className={`flex items-center gap-gutter-md border-2 border-b-4 rounded p-gutter-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-state-change ease-state-change ${lineClass}`}
                  >
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-sm font-label text-label-sm shrink-0 ${badgeClass}`}
                    >
                      Line {idx + 1}
                    </span>
                    <code className="font-mono text-mono-md text-light-on-surface">
                      {lineText}
                    </code>
                  </div>
                );
              })}
            </div>
          )}

          {/* Hint Banner */}
          {hintOpen && !checked && (
            <div
              role="alert"
              className="flex items-start gap-gutter-md p-gutter-md rounded-md bg-light-surface-variant text-light-on-surface-variant border border-light-outline-variant animate-spark-enter"
            >
              <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5" aria-hidden="true">
                lightbulb
              </span>
              <div className="flex-1">
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {q.hint}
                </p>
              </div>
              <button
                type="button"
                aria-label="Dismiss hint"
                onClick={() => setHintOpen(false)}
                className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-light-surface-container-high text-light-on-surface-variant shrink-0"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          )}

          {/* Instant Check Feedback */}
          {checked && isCorrect && (
            <div
              role="alert"
              className="flex items-start gap-gutter-md p-gutter-md rounded-md bg-success-container text-on-success-container border border-success animate-spark-enter"
            >
              <span
                className="material-symbols-outlined text-title-lg text-success shrink-0 mt-0.5"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex-1 flex flex-col gap-1">
                <span className="font-title text-title-md text-on-success-container">
                  Spot on!
                </span>
                <p className="font-body text-body-md text-on-success-container text-pretty">
                  {feedbackText}
                </p>
              </div>
            </div>
          )}

          {checked && !isCorrect && (
            <div
              role="alert"
              className="flex items-start gap-gutter-md p-gutter-md rounded-md bg-light-error-container text-light-on-error-container border border-light-error animate-spark-enter"
            >
              <span
                className="material-symbols-outlined text-title-lg text-light-error shrink-0 mt-0.5"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                info
              </span>
              <div className="flex-1 flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-error-container">
                  Not quite — here is why
                </span>
                <p className="font-body text-body-md text-light-on-error-container text-pretty">
                  {feedbackText}
                </p>
              </div>
            </div>
          )}
        </article>
      </main>

      {/* Bottom Action Bar */}
      <footer className="relative z-10 w-full border-t border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-3xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setHintOpen((h) => !h)}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                lightbulb
              </span>
              <span>{hintOpen ? 'Hide hint' : 'Show hint'}</span>
            </button>

            <span className="hidden sm:inline font-label text-label-sm text-light-on-surface-variant">
              Press 1–4 to pick · Enter to check
            </span>
          </div>

          <button
            type="button"
            disabled={!canCheck}
            onClick={handleCheck}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 disabled:bg-light-surface-container-highest disabled:text-light-on-surface-variant disabled:cursor-not-allowed disabled:shadow-none whitespace-nowrap shrink-0"
          >
            <span>
              {checked
                ? currentIdx + 1 < questions.length
                  ? 'Next question'
                  : 'Finish & see score'
                : 'Check answer'}
            </span>
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};
