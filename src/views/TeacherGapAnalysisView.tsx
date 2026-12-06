import React, { useState } from 'react';
import { GeometricBackdrop } from '../components/GeometricBackdrop';
import { HeatmapCell, MathQuestion } from '../types/sparkunit';

interface TeacherGapAnalysisViewProps {
  cells: HeatmapCell[];
  totalUnitQuestions: number;
  assignedDrills: string[];
  onAddQuestion: (question: MathQuestion) => void;
  onAssignDrill: (title: string) => void;
  onOpenStudentAnalytics: () => void;
}

export const TeacherGapAnalysisView: React.FC<TeacherGapAnalysisViewProps> = ({
  cells,
  totalUnitQuestions,
  assignedDrills,
  onAddQuestion,
  onAssignDrill,
  onOpenStudentAnalytics,
}) => {
  const [copied, setCopied] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [bloomOption, setBloomOption] = useState('Understand · Multiple choice');
  const [conceptOption, setConceptOption] = useState('Inner Derivatives');
  const [stemInput, setStemInput] = useState('');
  const [equationInput, setEquationInput] = useState('f(x) = ln(3x² + 2)');
  const [builderToast, setBuilderToast] = useState(false);

  const defaultSelected = cells.find((c) => c.isDefaultSelected) ?? cells[0];
  const [selectedCellId, setSelectedCellId] = useState<string>(defaultSelected.id);
  const [justAssignedId, setJustAssignedId] = useState<string | null>(null);

  const selectedCell = cells.find((c) => c.id === selectedCellId) ?? defaultSelected;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('482-910').catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const stem =
      stemInput.trim() || `Find the derivative using ${conceptOption}:`;
    const eq = equationInput.trim() || 'f(x) = ln(3x² + 2)';
    const nextNum = totalUnitQuestions + 1;
    const isApply = bloomOption.startsWith('Apply');
    const isEval = bloomOption.startsWith('Evaluate');
    const isAnalyze = bloomOption.startsWith('Analyze');

    let newQ: MathQuestion;
    if (isApply) {
      newQ = {
        id: `custom-${Date.now()}`,
        type: 'apply',
        number: nextNum,
        total: nextNum,
        bloomLabel: "Bloom's Level 3 · Apply",
        typeLabel: 'Numeric solve',
        concept: `Concept: ${conceptOption}`,
        stem,
        equation: eq,
        promptLabel: "Enter your exact numerical value for f'(1):",
        inputPrefix: "f'(1) =",
        inputPlaceholder: 'e.g. 6',
        correctAnswer: '6',
        successWhy: 'Great application of the Chain Rule at x = 1!',
        errorWhy: 'Double-check your inner derivative factor before substituting x = 1.',
        hint: `Hint: Apply ${conceptOption} step-by-step before evaluating.`,
      };
    } else if (isEval) {
      newQ = {
        id: `custom-${Date.now()}`,
        type: 'evaluate',
        number: nextNum,
        total: nextNum,
        bloomLabel: "Bloom's Level 5 · Evaluate",
        typeLabel: 'Spot the mistake',
        concept: `Concept: ${conceptOption}`,
        stem,
        equation: eq,
        evalLines: [
          'Outer derivative of ln(u) is 1 / u → 1 / (3x² + 2)',
          'Inner derivative of 3x² + 2 is 3x',
          'Final answer: 3x / (3x² + 2)',
        ],
        correctLine: 1,
        successWhy: 'Sharp eye! d/dx(3x²) is 6x, not 3x.',
        errorWhy: 'Inspect Line 2: the derivative of 3x² is 6x.',
        hint: 'Hint: Check the Power Rule in Line 2.',
      };
    } else if (isAnalyze) {
      newQ = {
        id: `custom-${Date.now()}`,
        type: 'analyze',
        number: nextNum,
        total: nextNum,
        bloomLabel: "Bloom's Level 4 · Analyze",
        typeLabel: 'Order steps',
        concept: `Concept: ${conceptOption}`,
        stem,
        equation: eq,
        sequencePool: [
          { id: '1', text: 'Simplify quotient: 6x / (3x² + 2)' },
          { id: '0', text: 'Apply outer derivative: 1 / (3x² + 2) · d/dx[3x² + 2]' },
          { id: '2', text: 'Multiply by inner derivative 6x' },
        ],
        correctOrder: ['0', '2', '1'],
        successWhy: 'Clean step ordering from outer rule to inner derivative and simplification!',
        errorWhy: 'Start with the outer rule 1/u, multiply by du/dx = 6x, then simplify.',
        hint: 'Hint: Differentiate the outer function first.',
      };
    } else {
      newQ = {
        id: `custom-${Date.now()}`,
        type: 'mcq',
        number: nextNum,
        total: nextNum,
        bloomLabel: "Bloom's Level 2 · Understand",
        typeLabel: 'Multiple choice',
        concept: `Concept: ${conceptOption}`,
        stem,
        equation: eq,
        options: [
          {
            letter: 'A',
            text: '6x / (3x² + 2)',
            why: 'Spot on! Outer derivative 1/(3x²+2) times inner derivative 6x.',
          },
          {
            letter: 'B',
            text: '1 / (3x² + 2)',
            why: 'Remember to multiply by the inner derivative 6x.',
          },
          {
            letter: 'C',
            text: '3x / (3x² + 2)',
            why: 'd/dx(3x²) = 6x, not 3x.',
          },
          {
            letter: 'D',
            text: '1 / (6x)',
            why: 'Keep the full inner expression (3x² + 2) in the denominator.',
          },
        ],
        correctIndex: 0,
        hint: 'Hint: d/dx[ln(u)] = u\' / u.',
      };
    }

    onAddQuestion(newQ);
    setBuilderToast(true);
    setStemInput('');
    window.setTimeout(() => {
      setBuilderToast(false);
      setBuilderOpen(false);
    }, 1100);
  };

  const handleAssignCellDrill = () => {
    onAssignDrill(selectedCell.title);
    setJustAssignedId(selectedCell.id);
    window.setTimeout(() => setJustAssignedId(null), 1600);
  };

  const rows: Array<{ label: string; topicKey: string }> = [
    { label: 'Product Rule', topicKey: 'Product Rule' },
    { label: 'Exponential', topicKey: 'Exponential' },
    { label: 'Inner Deriv.', topicKey: 'Inner Deriv.' },
  ];

  const getCellColorClass = (cell: HeatmapCell) => {
    if (cell.severity === 'good') return 'bg-success-container text-on-success-container';
    if (cell.severity === 'moderate') return 'bg-light-surface-container-low text-light-primary';
    if (cell.severity === 'warning') return 'bg-accent-sun text-on-accent-sun';
    return 'bg-light-error-container text-light-on-error-container';
  };

  const isCellAssigned = assignedDrills.includes(selectedCell.title);

  return (
    <div className="relative min-h-screen flex flex-col bg-light-surface overflow-hidden">
      <GeometricBackdrop variant="default" />

      {/* Teacher Workspace Header */}
      <header className="relative z-10 w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg flex-wrap">
          <div className="flex items-center gap-gutter-md min-w-0">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                school
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Teacher View · Period 2 (28 students)
              </p>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                AP Calculus AB · Unit 3: Derivatives &amp; Chain Rule ({totalUnitQuestions} Qs)
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0 flex-wrap">
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md hover:opacity-95 active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg text-on-accent-sun" aria-hidden="true">
                content_copy
              </span>
              <span className="tabular-nums">
                {copied ? 'Copied 482-910!' : 'Join: 482-910'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenStudentAnalytics}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                analytics
              </span>
              <span>Student analytics</span>
            </button>

            <button
              type="button"
              aria-expanded={builderOpen}
              onClick={() => setBuilderOpen((o) => !o)}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                add
              </span>
              <span>Add question</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Expandable Quick Question Builder */}
        {builderOpen && (
          <form
            onSubmit={handleSaveQuestion}
            className="bg-light-surface-container-lowest border-2 border-light-primary border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md animate-spark-enter"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Quick Bloom&apos;s Question Builder
              </h2>
              <button
                type="button"
                aria-label="Close builder"
                onClick={() => setBuilderOpen(false)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="builder-bloom" className="font-label text-label-md text-light-on-surface-variant">
                  Bloom&apos;s Level &amp; Format
                </label>
                <select
                  id="builder-bloom"
                  value={bloomOption}
                  onChange={(e) => setBloomOption(e.target.value)}
                  className="rounded border-2 border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option>Understand · Multiple choice</option>
                  <option>Apply · Numeric solve</option>
                  <option>Analyze · Order steps</option>
                  <option>Evaluate · Spot the mistake</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="builder-concept" className="font-label text-label-md text-light-on-surface-variant">
                  Concept Tag
                </label>
                <select
                  id="builder-concept"
                  value={conceptOption}
                  onChange={(e) => setConceptOption(e.target.value)}
                  className="rounded border-2 border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option>Inner Derivatives</option>
                  <option>Product Rule</option>
                  <option>Exponential &amp; Chain</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="builder-prompt" className="font-label text-label-md text-light-on-surface-variant">
                  Question Stem
                </label>
                <input
                  id="builder-prompt"
                  type="text"
                  value={stemInput}
                  onChange={(e) => setStemInput(e.target.value)}
                  placeholder="e.g. Find the mistake in d/dx[ln(3x²)]"
                  className="rounded border-2 border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="builder-eq" className="font-label text-label-md text-light-on-surface-variant">
                  Expression / Equation
                </label>
                <input
                  id="builder-eq"
                  type="text"
                  value={equationInput}
                  onChange={(e) => setEquationInput(e.target.value)}
                  className="rounded border-2 border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-gutter-sm">
              {builderToast && (
                <span className="font-label text-label-md text-success">
                  Added to Unit 3!
                </span>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <span>Save to Unit 3</span>
              </button>
            </div>
          </form>
        )}

        {/* Top Summary Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Class Average
            </span>
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-display text-display-lg text-light-on-surface tabular-nums">
                78%
              </span>
              <span className="font-label text-label-md text-success tabular-nums">
                26 / 28 submitted
              </span>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Top Concept Gap
            </span>
            <div className="flex items-baseline gap-gutter-sm flex-wrap">
              <span className="font-headline text-headline-md text-light-secondary">
                Inner Derivatives
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                13 students missed
              </span>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Bloom&apos;s Bottleneck
            </span>
            <div className="flex items-baseline gap-gutter-sm flex-wrap">
              <span className="font-headline text-headline-md text-light-primary">
                Analyze &amp; Evaluate
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                52% class avg
              </span>
            </div>
          </article>
        </section>

        {/* Interactive Gap Heatmap + Targeted Reteach Panel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left 7 cols: Concept x Bloom's Taxonomy Heatmap */}
          <article className="lg:col-span-7 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md flex-wrap">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Class Gap Heatmap
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Click any cell to inspect who missed it and assign a targeted follow-up.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[460px] grid grid-cols-[136px_repeat(4,minmax(0,1fr))] gap-gutter-sm items-center text-center">
                <div />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Understand
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Apply
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Analyze
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Evaluate
                </span>

                {rows.map((row) => {
                  const rowCells = cells.filter((c) => c.topic === row.topicKey);
                  return (
                    <React.Fragment key={row.topicKey}>
                      <span className="text-left font-title text-title-md text-light-on-surface">
                        {row.label}
                      </span>
                      {rowCells.map((cell) => {
                        const isSelected = cell.id === selectedCell.id;
                        return (
                          <button
                            key={cell.id}
                            type="button"
                            onClick={() => setSelectedCellId(cell.id)}
                            className={`py-3 rounded font-label text-label-md tabular-nums hover:-translate-y-0.5 active:translate-y-0.5 transition-transform duration-state-change ease-state-change ${getCellColorClass(
                              cell
                            )} ${
                              isSelected
                                ? cell.severity === 'critical'
                                  ? 'ring-2 ring-light-error animate-cell-pop'
                                  : 'ring-2 ring-light-primary animate-cell-pop'
                                : ''
                            }`}
                          >
                            {cell.score}%
                          </button>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </article>

          {/* Right 5 cols: Selected Gap Inspector & One-Click Reteach */}
          <article className="lg:col-span-5 bg-light-surface-container-lowest border-2 border-light-primary border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-lg text-light-on-surface">
                {selectedCell.title}
              </span>
              <span
                className={`px-2.5 py-1 rounded-full font-label text-label-sm tabular-nums ${
                  selectedCell.severity === 'critical'
                    ? 'bg-light-error-container text-light-on-error-container'
                    : selectedCell.severity === 'warning'
                    ? 'bg-accent-sun text-on-accent-sun'
                    : selectedCell.severity === 'moderate'
                    ? 'bg-light-surface-container-low text-light-primary'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                {selectedCell.score}%
              </span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {selectedCell.description}
            </p>

            <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary">
                Students needing follow-up
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                {selectedCell.studentsText}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAssignCellDrill}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                {justAssignedId === selectedCell.id || isCellAssigned ? 'check_circle' : 'send'}
              </span>
              <span>
                {justAssignedId === selectedCell.id
                  ? 'Drill assigned!'
                  : isCellAssigned
                  ? 'Drill assigned to students'
                  : 'Assign targeted drill'}
              </span>
            </button>
          </article>
        </section>
      </main>
    </div>
  );
};
