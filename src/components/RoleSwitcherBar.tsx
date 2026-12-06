import React from 'react';
import { AppView } from '../types/sparkunit';

interface RoleSwitcherBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  teacherAssignedCount: number;
}

export const RoleSwitcherBar: React.FC<RoleSwitcherBarProps> = ({
  currentView,
  onNavigate,
  teacherAssignedCount,
}) => {
  const isTeacher = currentView === 'teacher-gaps' || currentView === 'teacher-analytics';

  return (
    <nav
      aria-label="Workspace switcher"
      className="relative z-20 w-full bg-light-inverse-surface text-light-inverse-on-surface border-b border-light-outline-variant/20"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-2 flex items-center justify-between gap-gutter-md flex-wrap">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-label text-label-sm text-light-inverse-primary whitespace-nowrap shrink-0">
            SparkUnit Workspace
          </span>
          <div className="inline-flex items-center gap-1 p-0.5 rounded bg-light-surface-container-highest/15 border border-white/10">
            <button
              type="button"
              onClick={() => onNavigate('student-home')}
              className={`px-3 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                !isTeacher
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-inverse-on-surface/80 hover:text-white'
              }`}
            >
              Student Portal
            </button>
            <button
              type="button"
              onClick={() => onNavigate('teacher-gaps')}
              className={`px-3 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                isTeacher
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-inverse-on-surface/80 hover:text-white'
              }`}
            >
              Teacher Console
            </button>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm overflow-x-auto">
          {!isTeacher ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate('student-home')}
                className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                  currentView === 'student-home'
                    ? 'bg-white/15 text-white'
                    : 'text-light-inverse-on-surface/75 hover:text-white'
                }`}
              >
                All Subjects
              </button>
              <button
                type="button"
                onClick={() => onNavigate('study-plan')}
                className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                  currentView === 'study-plan'
                    ? 'bg-white/15 text-white'
                    : 'text-light-inverse-on-surface/75 hover:text-white'
                }`}
              >
                Study Plan
                {teacherAssignedCount > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-accent-sun text-on-accent-sun text-[11px] tabular-nums">
                    {teacherAssignedCount} new
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('score-celebration')}
                className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                  currentView === 'score-celebration'
                    ? 'bg-white/15 text-white'
                    : 'text-light-inverse-on-surface/75 hover:text-white'
                }`}
              >
                Last Score
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('teacher-gaps')}
                className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                  currentView === 'teacher-gaps'
                    ? 'bg-white/15 text-white'
                    : 'text-light-inverse-on-surface/75 hover:text-white'
                }`}
              >
                Gap Heatmap &amp; Builder
              </button>
              <button
                type="button"
                onClick={() => onNavigate('teacher-analytics')}
                className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                  currentView === 'teacher-analytics'
                    ? 'bg-white/15 text-white'
                    : 'text-light-inverse-on-surface/75 hover:text-white'
                }`}
              >
                Student &amp; Topic Analytics
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
