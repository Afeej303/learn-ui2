import React, { useMemo, useState } from 'react';
import { GeometricBackdrop } from '../components/GeometricBackdrop';
import { StudentAnalyticsRecord } from '../types/sparkunit';

interface TeacherAnalyticsViewProps {
  students: StudentAnalyticsRecord[];
  onAssignClassGaps: () => void;
  onSendOneOnOne: (studentName: string) => void;
  onBackToHeatmap: () => void;
}

type StatusFilter = 'all' | 'reteach' | 'ontrack' | 'mastered';

export const TeacherAnalyticsView: React.FC<TeacherAnalyticsViewProps> = ({
  students,
  onAssignClassGaps,
  onSendOneOnOne,
  onBackToHeatmap,
}) => {
  const [copied, setCopied] = useState(false);
  const [assignClassToast, setAssignClassToast] = useState(false);
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id ?? 'jordan');
  const [sentOneOnOneMap, setSentOneOnOneMap] = useState<Record<string, boolean>>({});
  const [justSentId, setJustSentId] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      all: students.length,
      reteach: students.filter((s) => s.status === 'reteach').length,
      ontrack: students.filter((s) => s.status === 'ontrack').length,
      mastered: students.filter((s) => s.status === 'mastered').length,
    }),
    [students]
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchesStatus = activeFilter === 'all' || s.status === activeFilter;
      const matchesName = s.name.toLowerCase().includes(q);
      return matchesStatus && matchesName;
    });
  }, [students, activeFilter, searchQuery]);

  const selectedStudent =
    students.find((s) => s.id === selectedStudentId) ?? students[0];

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('482-910').catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const handleAutoAssign = () => {
    onAssignClassGaps();
    setAssignClassToast(true);
    window.setTimeout(() => setAssignClassToast(false), 1600);
  };

  const handleSendOneOnOne = () => {
    onSendOneOnOne(selectedStudent.name);
    setSentOneOnOneMap((prev) => ({ ...prev, [selectedStudent.id]: true }));
    setJustSentId(selectedStudent.id);
    window.setTimeout(() => setJustSentId(null), 1600);
  };

  const getGapBadgeClasses = (tone: StudentAnalyticsRecord['bloomGapTone']) => {
    if (tone === 'error') return 'bg-light-error-container text-light-on-error-container';
    if (tone === 'sun') return 'bg-accent-sun text-on-accent-sun';
    if (tone === 'success') return 'bg-success-container text-on-success-container';
    return 'bg-light-surface-variant text-light-on-surface-variant';
  };

  const getOverallColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-light-primary';
    if (score >= 60) return 'text-light-secondary';
    return 'text-light-error';
  };

  const getOverallBadgeClasses = (score: number) => {
    if (score >= 90) return 'bg-success-container text-on-success-container';
    if (score >= 70) return 'bg-light-surface-container-low text-light-primary';
    return 'bg-light-error-container text-light-on-error-container';
  };

  const tabs: Array<{ key: StatusFilter; label: string; styleClass: string }> = [
    {
      key: 'all',
      label: `All students (${counts.all})`,
      styleClass: 'bg-light-primary text-light-on-primary',
    },
    {
      key: 'reteach',
      label: `Needs reteach (${counts.reteach})`,
      styleClass: 'bg-light-error-container text-light-on-error-container',
    },
    {
      key: 'ontrack',
      label: `On track (${counts.ontrack})`,
      styleClass: 'bg-light-surface-variant text-light-on-surface-variant',
    },
    {
      key: 'mastered',
      label: `Mastered (${counts.mastered})`,
      styleClass: 'bg-success-container text-on-success-container',
    },
  ];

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
                AP Calculus AB · Unit 3: Detailed Analytics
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
              onClick={onBackToHeatmap}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                grid_view
              </span>
              <span>Gap heatmap</span>
            </button>

            <button
              type="button"
              onClick={handleAutoAssign}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                auto_awesome
              </span>
              <span>{assignClassToast ? 'Assigned to 8 students!' : 'Auto-assign gaps'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Analytics Workspace */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Filter & Search Bar */}
        <section className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-md shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-xs flex-wrap" role="tablist" aria-label="Filter students by status">
            {tabs.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-full font-label text-label-sm active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                    tab.styleClass
                  } ${active ? 'ring-2 ring-light-primary' : 'hover:opacity-90'}`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <span
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student..."
              aria-label="Search student by name"
              className="w-full pl-9 pr-3 py-2 rounded border-2 border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </div>
        </section>

        {/* Per-Student Table (8 cols) + Student Deep-Dive Inspector (4 cols) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left 8 cols */}
          <article className="lg:col-span-8 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg shadow-sm overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Per-Student &amp; Topic Breakdown
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Click a row to inspect
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant">
                      Student
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant text-right">
                      Overall
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant text-right">
                      Product
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant text-right">
                      Expon.
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant text-right">
                      Inner
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant">
                      Bloom&apos;s Gap
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-sm text-light-on-surface-variant text-right">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-gutter-md py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">
                        No students match your current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((s) => {
                      const selected = s.id === selectedStudent.id;
                      return (
                        <tr
                          key={s.id}
                          tabIndex={0}
                          onClick={() => setSelectedStudentId(s.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedStudentId(s.id);
                            }
                          }}
                          className={`cursor-pointer hover:bg-light-surface-container-low transition-colors duration-state-change ${
                            selected ? 'bg-light-surface-container-low' : ''
                          }`}
                        >
                          <td className="px-gutter-md py-3 font-title text-title-md text-light-on-surface whitespace-nowrap">
                            {s.name}
                          </td>
                          <td
                            className={`px-gutter-md py-3 font-label text-label-md text-right tabular-nums ${getOverallColor(
                              s.overall
                            )}`}
                          >
                            {s.overall}%
                          </td>
                          <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface text-right tabular-nums">
                            {s.product}%
                          </td>
                          <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface text-right tabular-nums">
                            {s.exp}%
                          </td>
                          <td
                            className={`px-gutter-md py-3 text-right tabular-nums ${
                              s.inner < 50
                                ? 'font-label text-label-md text-light-error'
                                : s.inner < 65
                                ? 'font-label text-label-md text-light-secondary'
                                : 'font-body text-body-md text-light-on-surface'
                            }`}
                          >
                            {s.inner}%
                          </td>
                          <td className="px-gutter-md py-3">
                            <span
                              className={`px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${getGapBadgeClasses(
                                s.bloomGapTone
                              )}`}
                            >
                              {s.bloomGapLabel}
                            </span>
                          </td>
                          <td className="px-gutter-md py-3 font-mono text-mono-md text-light-on-surface-variant text-right tabular-nums">
                            {s.time}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </article>

          {/* Right 4 cols: Student Deep-Dive Inspector */}
          <article
            key={selectedStudent.id}
            className="lg:col-span-4 bg-light-surface-container-lowest border-2 border-light-primary border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md animate-spark-enter"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Student Deep-Dive
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {selectedStudent.name}
                </h3>
              </div>
              <span
                className={`px-3 py-1 rounded-full font-label text-label-md tabular-nums ${getOverallBadgeClasses(
                  selectedStudent.overall
                )}`}
              >
                {selectedStudent.overall}%
              </span>
            </div>

            {/* Topic Bars */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Topic Mastery
              </span>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between font-label text-label-sm">
                  <span>Product Rule</span>
                  <span className="tabular-nums">{selectedStudent.product}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div
                    className="h-full rounded-full bg-light-primary"
                    style={{ width: `${selectedStudent.product}%` }}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between font-label text-label-sm">
                  <span>Exponential &amp; Chain</span>
                  <span className="tabular-nums">{selectedStudent.exp}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div
                    className="h-full rounded-full bg-light-secondary-container"
                    style={{ width: `${selectedStudent.exp}%` }}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between font-label text-label-sm">
                  <span>Inner Derivatives</span>
                  <span className="tabular-nums">{selectedStudent.inner}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div
                    className="h-full rounded-full bg-light-error"
                    style={{ width: `${selectedStudent.inner}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bloom's Profile */}
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex justify-between items-center">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Understand
                </span>
                <span className="font-label text-label-md text-light-on-surface tabular-nums">
                  {selectedStudent.understand}%
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex justify-between items-center">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Apply
                </span>
                <span className="font-label text-label-md text-light-on-surface tabular-nums">
                  {selectedStudent.apply}%
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex justify-between items-center">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Analyze
                </span>
                <span
                  className={`font-label text-label-md tabular-nums ${
                    selectedStudent.analyze < 55 ? 'text-light-error' : 'text-light-on-surface'
                  }`}
                >
                  {selectedStudent.analyze}%
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex justify-between items-center">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Evaluate
                </span>
                <span
                  className={`font-label text-label-md tabular-nums ${
                    selectedStudent.evaluate < 55 ? 'text-light-error' : 'text-light-on-surface'
                  }`}
                >
                  {selectedStudent.evaluate}%
                </span>
              </div>
            </div>

            {/* Key Missed Question */}
            <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary">
                Key Missed Question
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                {selectedStudent.missed}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSendOneOnOne}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                {justSentId === selectedStudent.id || sentOneOnOneMap[selectedStudent.id]
                  ? 'check_circle'
                  : 'send'}
              </span>
              <span>
                {justSentId === selectedStudent.id
                  ? `Sent to ${selectedStudent.name.split(' ')[0]}!`
                  : sentOneOnOneMap[selectedStudent.id]
                  ? `Practice sent to ${selectedStudent.name.split(' ')[0]}`
                  : 'Send 1-on-1 practice'}
              </span>
            </button>
          </article>
        </section>
      </main>
    </div>
  );
};
