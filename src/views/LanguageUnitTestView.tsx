import React, { useState } from 'react';
import { LanguageQuestion, TestCompletionResult } from '../types/sparkunit';

interface LanguageUnitTestViewProps {
  questions: LanguageQuestion[];
  onExit: () => void;
  onComplete: (result: TestCompletionResult) => void;
}

export const LanguageUnitTestView: React.FC<LanguageUnitTestViewProps> = ({
  questions,
  onExit,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedWord, setPickedWord] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showVocab, setShowVocab] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const q = questions[currentIdx];
  const progressPct = Math.round((q.number / q.total) * 100);

  const handlePlayAudio = () => {
    setIsPlaying(true);
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(q.spokenText);
        utterance.lang = 'es-ES';
        utterance.rate = 0.85;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // Fallback timer handles visual waveform
    }
    window.setTimeout(() => setIsPlaying(false), 2000);
  };

  const handleSelectQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setPickedWord(null);
    setChecked(false);
    setIsCorrect(false);
    setShowVocab(false);
  };

  const handleCheck = () => {
    if (checked) {
      if (currentIdx + 1 < questions.length) {
        handleSelectQuestion(currentIdx + 1);
      } else {
        const finalCorrect = Math.min(10, 6 + correctCount);
        const pct = Math.round((finalCorrect / 10) * 100);
        onComplete({
          subject: 'Spanish',
          unitSubtitle: 'Spanish III · Unit 4',
          unitTitle: 'Preterite vs. Imperfect',
          scorePct: pct,
          correctCount: finalCorrect,
          totalCount: 10,
          xpEarned: finalCorrect * 20,
          xpBreakdown: `${finalCorrect * 16} base + 25 fluency bonus`,
          bestStreak: Math.max(2, correctCount),
          badgeTitle: 'Tense Master',
          durationText: '8m 54s',
          summaryText:
            '¡Buen trabajo! You distinguished habitual imperfect triggers from completed preterite actions.',
          targetStudySubject: 'Spanish',
          modeLabel: '10 / 10 answered',
        });
      }
      return;
    }

    if (!pickedWord) return;
    const ok = pickedWord === q.correctWord;
    setChecked(true);
    setIsCorrect(ok);
    if (ok) {
      setCorrectCount((c) => c + 1);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-light-surface overflow-hidden">
      {/* Header */}
      <header className="w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={onExit}
              aria-label="Exit language check"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Spanish III · Dialogue &amp; Grammar Mode
              </p>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                Unit 4: Preterite vs. Imperfect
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

          <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md shrink-0">
            <span
              className="material-symbols-outlined text-label-lg text-success"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              translate
            </span>
            <span>Sentence Lab</span>
          </div>
        </div>
      </header>

      {/* Main Language Workspace */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-page-margin py-gutter-xl flex flex-col justify-center gap-gutter-lg">
        <article
          key={q.id}
          className="w-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg animate-card-swap"
        >
          {/* Audio Listen & Context Strip */}
          <div className="flex items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={handlePlayAudio}
                aria-label="Play Spanish audio"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change shrink-0"
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  volume_up
                </span>
              </button>
              <div>
                <p className="font-label text-label-sm text-light-primary">{q.audioSpeed}</p>
                <p className="font-body text-body-md text-light-on-surface">
                  {q.promptSentence}
                </p>
              </div>
            </div>

            <div
              className={`hidden sm:flex items-center gap-1 h-7 ${
                isPlaying ? 'wave-playing' : ''
              }`}
              aria-hidden="true"
            >
              <span className="wave-bar w-1 h-3 rounded-full bg-light-primary" />
              <span
                className="wave-bar w-1 h-6 rounded-full bg-light-primary"
                style={{ animationDelay: '120ms' }}
              />
              <span
                className="wave-bar w-1 h-4 rounded-full bg-light-primary"
                style={{ animationDelay: '240ms' }}
              />
              <span
                className="wave-bar w-1 h-7 rounded-full bg-light-primary"
                style={{ animationDelay: '80ms' }}
              />
              <span
                className="wave-bar w-1 h-4 rounded-full bg-light-primary"
                style={{ animationDelay: '200ms' }}
              />
            </div>
          </div>

          {/* Sentence Builder Prompt */}
          <div className="flex flex-col gap-gutter-sm">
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

            <h2 className="font-headline text-headline-md text-light-on-surface">
              {q.instruction}
            </h2>
          </div>

          {/* Sentence Drop Zone */}
          <div className="min-h-16 p-gutter-md rounded-md border-2 border-dashed border-light-outline-variant bg-light-surface-container-low/40 flex items-center gap-gutter-sm flex-wrap">
            <span className="font-body text-body-lg text-light-on-surface">
              {q.beforeBlank}
            </span>
            <span
              className={`px-4 py-1.5 rounded bg-light-surface-container-lowest border-2 font-title text-title-md ${
                checked
                  ? isCorrect
                    ? 'border-success text-success'
                    : 'border-light-error text-light-error'
                  : 'border-light-primary text-light-primary'
              }`}
            >
              {pickedWord ?? '___'}
            </span>
            <span className="font-body text-body-lg text-light-on-surface">
              {q.afterBlank}
            </span>
          </div>

          {/* Word Tile Bank */}
          <div className="flex items-center justify-between gap-gutter-md flex-wrap">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              {q.wordBank.map((word) => {
                const selected = pickedWord === word;
                return (
                  <button
                    key={word}
                    type="button"
                    disabled={checked}
                    onClick={() => {
                      setPickedWord(word);
                      setChecked(false);
                    }}
                    className={`px-4 py-2.5 rounded border-2 border-b-4 font-title text-title-md text-light-on-surface hover:border-light-primary hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-state-change ${
                      selected
                        ? 'border-light-primary bg-light-surface-variant animate-option-pop'
                        : 'border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    <span>{word}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowVocab((v) => !v)}
              className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                dictionary
              </span>
              <span>{showVocab ? 'Hide vocab hints' : 'Vocab hints'}</span>
            </button>
          </div>

          {/* Clickable Vocab Hints Panel */}
          {showVocab && (
            <div className="p-gutter-md rounded-md bg-light-surface-variant border border-light-outline-variant flex flex-col gap-gutter-xs animate-spark-enter">
              <span className="font-label text-label-sm text-light-primary">
                Contextual Vocabulary Hints
              </span>
              <div className="flex flex-col gap-1">
                {q.vocabHints.map((vh) => (
                  <div key={vh.word} className="font-body text-body-md text-light-on-surface">
                    <span className="font-title font-semibold">{vh.word}</span> —{' '}
                    <span className="text-light-on-surface-variant">{vh.meaning}</span>
                  </div>
                ))}
              </div>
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
                {isCorrect
                  ? q.successFeedback
                  : q.errorFeedback.replace('the imperfect', `the imperfect`) +
                    (pickedWord ? ` (instead of "${pickedWord}")` : '')}
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-gutter-md">
            <button
              type="button"
              disabled={!pickedWord}
              onClick={handleCheck}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change disabled:bg-light-surface-container-highest disabled:text-light-on-surface-variant disabled:cursor-not-allowed disabled:shadow-none whitespace-nowrap shrink-0"
            >
              <span>
                {checked
                  ? currentIdx + 1 < questions.length
                    ? 'Next sentence'
                    : 'Finish Unit 4'
                  : 'Check sentence'}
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
          Language UI adapts to audio prompts, contextual passages, and sentence construction
        </span>
      </footer>
    </div>
  );
};
