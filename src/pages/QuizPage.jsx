import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  ClipboardCheck,
  Clock,
  Play,
} from 'lucide-react';
import { COURSE_CATEGORIES, COURSES } from '../data/courses';
import {
  QUIZ_DIFFICULTIES,
  getCourseTopicName,
  getQuizForCourseAndDifficulty,
} from '../data/quizzes';
import { useLearning } from '../context/LearningContext';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Modal } from '../components/common/Modal';
import { QuizTimer } from '../components/quiz/QuizTimer';
import { QuizQuestion } from '../components/quiz/QuizQuestion';
import { QuizNavigator } from '../components/quiz/QuizNavigator';
import { QuizResults } from '../components/quiz/QuizResults';
import { QuizHistoryTable } from '../components/quiz/QuizHistoryTable';

export function QuizPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { quizHistory, recordQuizAttempt } = useLearning();

  const initialCourseId = searchParams.get('course') || '';
  const initialDifficulty = searchParams.get('difficulty') || 'Easy';

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeQuiz, setActiveQuiz] = useState(() =>
    initialCourseId ? getQuizForCourseAndDifficulty(initialCourseId, initialDifficulty) : null
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(() =>
    initialCourseId
      ? getQuizForCourseAndDifficulty(initialCourseId, initialDifficulty)?.timeLimitSeconds || 600
      : 0
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);

  const startQuiz = useCallback(
    (courseId, difficulty = 'Easy') => {
      const quizObj = getQuizForCourseAndDifficulty(courseId, difficulty);
      if (!quizObj) return;
      setActiveQuiz(quizObj);
      setSearchParams({ course: courseId, difficulty: quizObj.difficulty }, { replace: true });
      setCurrentIdx(0);
      setAnswers({});
      setMarkedForReview([]);
      setConfirmOpen(false);
      setSubmittedResult(null);
      setSecondsLeft(quizObj.timeLimitSeconds);
    },
    [setSearchParams]
  );

  const submitQuiz = useCallback(() => {
    if (!activeQuiz || submittedResult) return;

    let correctCount = 0;
    let unansweredCount = 0;

    activeQuiz.questions.forEach((q, idx) => {
      const ans = answers[idx];
      if (ans === undefined || ans === null) {
        unansweredCount += 1;
      } else if (ans === q.correctIndex) {
        correctCount += 1;
      }
    });

    const totalQuestions = activeQuiz.questions.length;
    const wrongCount = totalQuestions - correctCount - unansweredCount;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= activeQuiz.passingScore;
    const timeTakenSeconds = Math.max(0, activeQuiz.timeLimitSeconds - secondsLeft);

    const result = {
      courseId: activeQuiz.courseId,
      courseTitle: activeQuiz.courseTitle,
      topic: activeQuiz.topic,
      difficulty: activeQuiz.difficulty,
      quizTitle: `${activeQuiz.topic} (${activeQuiz.difficulty})`,
      score,
      correctCount,
      wrongCount,
      unansweredCount,
      totalQuestions,
      passed,
      timeTakenSeconds,
      answers,
    };

    recordQuizAttempt(result);
    setConfirmOpen(false);
    setSubmittedResult(result);
  }, [activeQuiz, answers, secondsLeft, submittedResult, recordQuizAttempt]);

  useEffect(() => {
    if (!activeQuiz || submittedResult) return undefined;
    if (secondsLeft <= 0) {
      submitQuiz();
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeQuiz, submittedResult, secondsLeft, submitQuiz]);

  const handleBackToList = () => {
    setActiveQuiz(null);
    setSubmittedResult(null);
    setConfirmOpen(false);
    setSearchParams({}, { replace: true });
  };

  const toggleReview = (idx) => {
    setMarkedForReview((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const highestScore = useMemo(() => {
    if (quizHistory.length === 0) return 0;
    return Math.max(...quizHistory.map((h) => h.score));
  }, [quizHistory]);

  const averageScore = useMemo(() => {
    if (quizHistory.length === 0) return 0;
    return Math.round(quizHistory.reduce((sum, h) => sum + h.score, 0) / quizHistory.length);
  }, [quizHistory]);

  const filteredCourses = useMemo(() => {
    if (selectedCategory === 'All') return COURSES;
    return COURSES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  if (activeQuiz) {
    const totalQuestions = activeQuiz.questions.length;
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = totalQuestions - answeredCount;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={handleBackToList}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-teal-primary dark:text-slate-400 dark:hover:text-teal-secondary"
            >
              <ArrowLeft className="h-4 w-4" />
              All Topic Quizzes
            </button>
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-bold text-navy-dark dark:text-white">
                {activeQuiz.topic}
              </h1>
              <Badge variant="primary">{activeQuiz.difficulty}</Badge>
            </div>
            <p className="text-xs text-text-muted dark:text-slate-400">
              {activeQuiz.courseTitle} &middot; {activeQuiz.category}
            </p>
          </div>

          {!submittedResult && <QuizTimer secondsLeft={secondsLeft} />}
        </div>

        {submittedResult ? (
          <QuizResults
            quiz={activeQuiz}
            answers={answers}
            result={submittedResult}
            onRetry={() => startQuiz(activeQuiz.courseId, activeQuiz.difficulty)}
            onBack={handleBackToList}
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Card className="space-y-6">
                <QuizQuestion
                  question={activeQuiz.questions[currentIdx]}
                  questionIndex={currentIdx}
                  totalQuestions={totalQuestions}
                  selectedOption={answers[currentIdx]}
                  isMarkedForReview={markedForReview.includes(currentIdx)}
                  onSelectOption={(optIdx) =>
                    setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }))
                  }
                  onToggleReview={() => toggleReview(currentIdx)}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5 dark:border-navy-light">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => i - 1)}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  <div className="flex items-center gap-2.5">
                    {currentIdx < totalQuestions - 1 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentIdx((i) => i + 1)}
                      >
                        Next
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                    <Button size="sm" onClick={() => setConfirmOpen(true)}>
                      Submit Quiz
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-4">
              <QuizNavigator
                questions={activeQuiz.questions}
                currentIndex={currentIdx}
                answers={answers}
                markedForReview={markedForReview}
                onJumpTo={setCurrentIdx}
              />
            </div>
          </div>
        )}

        <Modal
          isOpen={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          title="Confirm Quiz Submission"
        >
          <div className="space-y-4">
            <p className="text-sm text-text-muted dark:text-slate-300">
              Are you sure you want to submit your answers for{' '}
              <span className="font-semibold text-navy-dark dark:text-white">
                {activeQuiz.topic} ({activeQuiz.difficulty})
              </span>
              ?
            </p>

            <div className="grid grid-cols-3 gap-3 rounded-xl bg-surface-soft p-3.5 text-center dark:bg-navy-deep">
              <div>
                <p className="text-xs text-text-muted dark:text-slate-400">Answered</p>
                <p className="text-lg font-bold text-teal-primary dark:text-teal-secondary">
                  {answeredCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted dark:text-slate-400">Unanswered</p>
                <p className="text-lg font-bold text-navy-dark dark:text-white">
                  {unansweredCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted dark:text-slate-400">Marked</p>
                <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                  {markedForReview.length}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmOpen(false)}>
                Continue Quiz
              </Button>
              <Button size="sm" onClick={submitQuiz}>
                Confirm &amp; Submit
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-navy-dark dark:text-white">
          Topic Quizzes &amp; Assessments
        </h1>
        <p className="mt-1 text-sm text-text-muted dark:text-slate-400">
          Choose any course topic and difficulty (Easy 10m, Medium 15m, Hard 20m). Each quiz has
          10 MCQ &amp; True/False questions with a 70% passing score.
        </p>
      </div>

      {/* Quiz Performance Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-text-muted dark:text-slate-400">
              Attempts Completed
            </p>
            <p className="text-2xl font-bold text-navy-dark dark:text-white">
              {quizHistory.length}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-text-muted dark:text-slate-400">
              Highest Score
            </p>
            <p className="text-2xl font-bold text-navy-dark dark:text-white">
              {quizHistory.length > 0 ? `${highestScore}%` : '—'}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-text-muted dark:text-slate-400">
              Average Score
            </p>
            <p className="text-2xl font-bold text-navy-dark dark:text-white">
              {quizHistory.length > 0 ? `${averageScore}%` : '—'}
            </p>
          </div>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {COURSE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-teal-primary text-white shadow-xs'
                  : 'bg-white text-navy-dark border border-border-subtle hover:bg-teal-light hover:text-teal-primary dark:border-navy-light dark:bg-navy-dark dark:text-slate-300 dark:hover:bg-navy-light'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Topic-wise Course Quizzes */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => {
          const topicName = getCourseTopicName(course.id);
          return (
            <Card key={course.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary">{course.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-text-muted dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-teal-primary dark:text-teal-secondary" />
                    10 Questions
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-navy-dark dark:text-white">
                  {topicName}
                </h3>
                <p className="mt-1 text-xs text-text-muted dark:text-slate-400">
                  Course: {course.title}
                </p>
              </div>

              <div className="mt-5 border-t border-border-subtle pt-4 dark:border-navy-light">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted dark:text-slate-400">
                  Select Difficulty
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {QUIZ_DIFFICULTIES.map((diff) => (
                    <Button
                      key={diff.id}
                      variant={diff.id === 'Easy' ? 'primary' : 'outline'}
                      size="sm"
                      className="px-2 py-1.5 text-xs"
                      onClick={() => startQuiz(course.id, diff.id)}
                    >
                      <Play className="h-3 w-3" />
                      {diff.label} ({diff.minutes}m)
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <QuizHistoryTable history={quizHistory} onRetake={startQuiz} />
    </div>
  );
}
