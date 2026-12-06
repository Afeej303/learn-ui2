import { useEffect, useState } from 'react';
import { RoleSwitcherBar } from './components/RoleSwitcherBar';
import {
  BIOLOGY_QUESTIONS,
  DEFAULT_CELEBRATION_RESULT,
  HISTORY_QUESTIONS,
  INITIAL_HEATMAP_CELLS,
  INITIAL_MATH_QUESTIONS,
  INITIAL_STUDENTS_ANALYTICS,
  INITIAL_SUBJECTS,
  INNER_DERIVATIVE_DRILL,
  LANGUAGE_QUESTIONS,
  MIXED_WARMUP_DRILL,
} from './data/mockData';
import {
  AppView,
  MathQuestion,
  StudentAnalyticsRecord,
  SubjectCardData,
  SubjectKey,
  TestCompletionResult,
} from './types/sparkunit';
import { BiologyUnitTestView } from './views/BiologyUnitTestView';
import { HistoryUnitTestView } from './views/HistoryUnitTestView';
import { LanguageUnitTestView } from './views/LanguageUnitTestView';
import { MathUnitTestView } from './views/MathUnitTestView';
import { ScoreCelebrationView } from './views/ScoreCelebrationView';
import { StudentHomeView } from './views/StudentHomeView';
import { StudyPlanView } from './views/StudyPlanView';
import { TeacherAnalyticsView } from './views/TeacherAnalyticsView';
import { TeacherGapAnalysisView } from './views/TeacherGapAnalysisView';

type MathSessionMode = 'unit3' | 'inner-drill' | 'mixed-warmup';

interface PersistedState {
  xpTotal: number;
  streakDays: number;
  customQuestions: MathQuestion[];
  assignedDrills: string[];
  innerDrillCompleted: boolean;
  mixedWarmupCompleted: boolean;
  lastResult: TestCompletionResult;
}

const STORAGE_KEY = 'sparkunit_app_state_v1';

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        xpTotal: typeof parsed.xpTotal === 'number' ? parsed.xpTotal : 1420,
        streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 5,
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
        assignedDrills: Array.isArray(parsed.assignedDrills) ? parsed.assignedDrills : [],
        innerDrillCompleted: Boolean(parsed.innerDrillCompleted),
        mixedWarmupCompleted: Boolean(parsed.mixedWarmupCompleted),
        lastResult: parsed.lastResult ?? DEFAULT_CELEBRATION_RESULT,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    xpTotal: 1420,
    streakDays: 5,
    customQuestions: [],
    assignedDrills: [],
    innerDrillCompleted: false,
    mixedWarmupCompleted: false,
    lastResult: DEFAULT_CELEBRATION_RESULT,
  };
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialState);
  const [currentView, setCurrentView] = useState<AppView>('student-home');
  const [mathMode, setMathMode] = useState<MathSessionMode>('unit3');
  const [subjects, setSubjects] = useState<SubjectCardData[]>(INITIAL_SUBJECTS);
  const [students, setStudents] = useState<StudentAnalyticsRecord[]>(INITIAL_STUDENTS_ANALYTICS);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage write errors
    }
  }, [persisted]);

  const allMathQuestions = [...INITIAL_MATH_QUESTIONS, ...persisted.customQuestions];

  const handleLaunchSubject = (_subject: SubjectKey, view: AppView) => {
    if (view === 'math-test') {
      setMathMode('unit3');
    }
    setCurrentView(view);
  };

  const handleTestComplete = (result: TestCompletionResult) => {
    setPersisted((prev) => ({
      ...prev,
      xpTotal: prev.xpTotal + result.xpEarned,
      streakDays: Math.max(prev.streakDays, result.bestStreak),
      innerDrillCompleted:
        prev.innerDrillCompleted || (result.subject === 'Mathematics' && mathMode === 'inner-drill'),
      mixedWarmupCompleted:
        prev.mixedWarmupCompleted || (result.subject === 'Mathematics' && mathMode === 'mixed-warmup'),
      lastResult: result,
    }));

    setSubjects((prev) =>
      prev.map((s) =>
        s.key === result.subject
          ? {
              ...s,
              mastery: Math.max(s.mastery, result.scorePct),
              statusText: result.scorePct >= 90 ? 'Completed' : s.statusText,
            }
          : s
      )
    );

    if (result.subject === 'Mathematics') {
      setStudents((prev) =>
        prev.map((st) =>
          st.id === 'nia'
            ? {
                ...st,
                overall: Math.max(st.overall, result.scorePct),
                inner:
                  mathMode === 'inner-drill'
                    ? Math.max(st.inner, 88)
                    : Math.max(st.inner, result.scorePct >= 75 ? 65 : st.inner),
                status: result.scorePct >= 90 ? 'mastered' : 'ontrack',
              }
            : st
        )
      );
    }

    setCurrentView('score-celebration');
  };

  const handleAddTeacherQuestion = (question: MathQuestion) => {
    setPersisted((prev) => ({
      ...prev,
      customQuestions: [...prev.customQuestions, question],
    }));
  };

  const handleAssignDrill = (title: string) => {
    setPersisted((prev) => ({
      ...prev,
      assignedDrills: prev.assignedDrills.includes(title)
        ? prev.assignedDrills
        : [...prev.assignedDrills, title],
    }));
  };

  const handleAssignClassGaps = () => {
    handleAssignDrill('Inner Derivatives · Analyze');
  };

  const handleSendOneOnOne = (studentName: string) => {
    if (studentName.startsWith('Nia')) {
      handleAssignDrill('1-on-1 Chain Rule Practice');
    }
  };

  const activeMathQuestions =
    mathMode === 'inner-drill'
      ? INNER_DERIVATIVE_DRILL
      : mathMode === 'mixed-warmup'
      ? MIXED_WARMUP_DRILL
      : allMathQuestions;

  const mathUnitSubtitle =
    mathMode === 'inner-drill'
      ? 'Targeted Drill · Inner Derivatives'
      : mathMode === 'mixed-warmup'
      ? 'Mixed Warmup · Exponential & Product'
      : 'AP Calculus AB · Unit 3';

  const mathUnitTitle =
    mathMode === 'inner-drill'
      ? 'Multiply by du/dx Practice'
      : mathMode === 'mixed-warmup'
      ? 'Retention Warmup Mix'
      : 'Derivatives & Chain Rule';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <RoleSwitcherBar
        currentView={currentView}
        onNavigate={(view) => {
          if (view === 'math-test') setMathMode('unit3');
          setCurrentView(view);
        }}
        teacherAssignedCount={persisted.assignedDrills.length}
      />

      <div className="flex-1 flex flex-col">
        {currentView === 'student-home' && (
          <StudentHomeView
            subjects={subjects}
            streakDays={persisted.streakDays}
            xpTotal={persisted.xpTotal}
            assignedDrills={persisted.assignedDrills}
            onLaunchSubject={handleLaunchSubject}
            onOpenStudyPlan={() => setCurrentView('study-plan')}
          />
        )}

        {currentView === 'math-test' && (
          <MathUnitTestView
            key={mathMode}
            questions={activeMathQuestions}
            unitSubtitle={mathUnitSubtitle}
            unitTitle={mathUnitTitle}
            initialStreak={3}
            isDrillMode={mathMode !== 'unit3'}
            onExit={() =>
              setCurrentView(mathMode === 'unit3' ? 'student-home' : 'study-plan')
            }
            onComplete={handleTestComplete}
          />
        )}

        {currentView === 'history-test' && (
          <HistoryUnitTestView
            questions={HISTORY_QUESTIONS}
            onExit={() => setCurrentView('student-home')}
            onComplete={handleTestComplete}
          />
        )}

        {currentView === 'language-test' && (
          <LanguageUnitTestView
            questions={LANGUAGE_QUESTIONS}
            onExit={() => setCurrentView('student-home')}
            onComplete={handleTestComplete}
          />
        )}

        {currentView === 'biology-test' && (
          <BiologyUnitTestView
            questions={BIOLOGY_QUESTIONS}
            onExit={() => setCurrentView('student-home')}
            onComplete={handleTestComplete}
          />
        )}

        {currentView === 'score-celebration' && (
          <ScoreCelebrationView
            result={persisted.lastResult}
            onBackHome={() => setCurrentView('student-home')}
            onViewStudyPlan={() => setCurrentView('study-plan')}
          />
        )}

        {currentView === 'study-plan' && (
          <StudyPlanView
            streakCount={persisted.streakDays}
            innerDrillCompleted={persisted.innerDrillCompleted}
            mixedWarmupCompleted={persisted.mixedWarmupCompleted}
            assignedDrills={persisted.assignedDrills}
            onBackHome={() => setCurrentView('student-home')}
            onStartInnerDrill={() => {
              setMathMode('inner-drill');
              setCurrentView('math-test');
            }}
            onStartMixedWarmup={() => {
              setMathMode('mixed-warmup');
              setCurrentView('math-test');
            }}
          />
        )}

        {currentView === 'teacher-gaps' && (
          <TeacherGapAnalysisView
            cells={INITIAL_HEATMAP_CELLS}
            totalUnitQuestions={8 + allMathQuestions.length}
            assignedDrills={persisted.assignedDrills}
            onAddQuestion={handleAddTeacherQuestion}
            onAssignDrill={handleAssignDrill}
            onOpenStudentAnalytics={() => setCurrentView('teacher-analytics')}
          />
        )}

        {currentView === 'teacher-analytics' && (
          <TeacherAnalyticsView
            students={students}
            onAssignClassGaps={handleAssignClassGaps}
            onSendOneOnOne={handleSendOneOnOne}
            onBackToHeatmap={() => setCurrentView('teacher-gaps')}
          />
        )}
      </div>
    </div>
  );
}
