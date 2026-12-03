import { createContext, useContext, useEffect, useState } from 'react';
import { COURSES, getAllLessons, getCourseById } from '../data/courses';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { useAuth } from './AuthContext';

const LearningContext = createContext(null);

function createDemoState() {
  const now = Date.now();
  return {
    enrolledCourseIds: ['react-modern-ui', 'ui-ux-systems'],
    completedLessons: {
      'react-modern-ui': ['react-1', 'react-2'],
      'ui-ux-systems': ['ux-1', 'ux-2', 'ux-3'],
    },
    lastLessonByCourse: {
      'react-modern-ui': 'react-3',
      'ui-ux-systems': 'ux-3',
    },
    quizHistory: [
      {
        id: 'quiz-seed-1',
        courseId: 'ui-ux-systems',
        courseTitle: 'Design Systems & SaaS UI Craft',
        quizTitle: 'Design Systems & UI Craft Quiz',
        score: 100,
        correctCount: 3,
        totalQuestions: 3,
        passed: true,
        answers: [1, 1, 1],
        takenAt: new Date(now - 86400000 * 2).toISOString(),
      },
    ],
    certificates: [
      {
        id: 'CERT-SS-2026-UX01',
        courseId: 'ui-ux-systems',
        courseTitle: 'Design Systems & SaaS UI Craft',
        instructorName: 'Marcus Chen',
        issuedAt: new Date(now - 86400000 * 2).toISOString(),
      },
    ],
    activities: [
      {
        id: 'act-1',
        type: 'certificate',
        message: 'Earned certificate for Design Systems & SaaS UI Craft',
        timestamp: new Date(now - 86400000 * 2).toISOString(),
      },
      {
        id: 'act-2',
        type: 'quiz',
        message: 'Scored 100% on Design Systems & UI Craft Quiz',
        timestamp: new Date(now - 86400000 * 2).toISOString(),
      },
      {
        id: 'act-3',
        type: 'lesson',
        message: 'Completed "State & Custom Hooks Patterns" in Modern React',
        timestamp: new Date(now - 86400000).toISOString(),
      },
    ],
  };
}

function createEmptyState() {
  return {
    enrolledCourseIds: [],
    completedLessons: {},
    lastLessonByCourse: {},
    quizHistory: [],
    certificates: [],
    activities: [],
  };
}

export function LearningProvider({ children }) {
  const { user } = useAuth();
  const storageKey = user ? `learning_${user.id}` : null;

  const [state, setState] = useState(() => {
    if (!storageKey) return createEmptyState();
    const saved = getStorageItem(storageKey, null);
    if (saved) return saved;
    return user?.id === 'demo-student-1' ? createDemoState() : createEmptyState();
  });

  useEffect(() => {
    if (!storageKey) {
      setState(createEmptyState());
      return;
    }
    const saved = getStorageItem(storageKey, null);
    if (saved) {
      setState(saved);
    } else {
      const initial = user?.id === 'demo-student-1' ? createDemoState() : createEmptyState();
      setStorageItem(storageKey, initial);
      setState(initial);
    }
  }, [storageKey, user?.id]);

  const updateState = (updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (storageKey) setStorageItem(storageKey, next);
      return next;
    });
  };

  const addActivity = (activities, type, message) => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      message,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...activities].slice(0, 20);
  };

  const enrollCourse = (courseId) => {
    const course = getCourseById(courseId);
    if (!course) return;
    updateState((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      const lessons = getAllLessons(course);
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
        lastLessonByCourse: {
          ...prev.lastLessonByCourse,
          [courseId]: lessons[0]?.id || '',
        },
        activities: addActivity(prev.activities, 'enroll', `Enrolled in ${course.title}`),
      };
    });
  };

  const unenrollCourse = (courseId) => {
    const course = getCourseById(courseId);
    updateState((prev) => {
      const nextCompleted = { ...prev.completedLessons };
      delete nextCompleted[courseId];
      const nextLast = { ...prev.lastLessonByCourse };
      delete nextLast[courseId];
      return {
        ...prev,
        enrolledCourseIds: prev.enrolledCourseIds.filter((id) => id !== courseId),
        completedLessons: nextCompleted,
        lastLessonByCourse: nextLast,
        activities: course
          ? addActivity(prev.activities, 'unenroll', `Unenrolled from ${course.title}`)
          : prev.activities,
      };
    });
  };

  const toggleLessonComplete = (courseId, lessonId, forceValue = null) => {
    const course = getCourseById(courseId);
    if (!course) return;
    const allLessons = getAllLessons(course);
    const lessonObj = allLessons.find((l) => l.id === lessonId);

    updateState((prev) => {
      const currentList = prev.completedLessons[courseId] || [];
      const alreadyDone = currentList.includes(lessonId);
      const shouldBeDone = forceValue !== null ? forceValue : !alreadyDone;

      if (shouldBeDone === alreadyDone) return prev;

      const nextList = shouldBeDone
        ? [...currentList, lessonId]
        : currentList.filter((id) => id !== lessonId);

      let nextActivities = prev.activities;
      if (shouldBeDone && lessonObj) {
        nextActivities = addActivity(
          nextActivities,
          'lesson',
          `Completed "${lessonObj.title}" in ${course.title}`
        );
      }

      let nextCertificates = prev.certificates;
      const allDone = allLessons.length > 0 && nextList.length === allLessons.length;
      const hasCert = prev.certificates.some((c) => c.courseId === courseId);

      if (allDone && !hasCert) {
        const cert = {
          id: `CERT-SS-${new Date().getFullYear()}-${courseId.slice(0, 4).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
          courseId: course.id,
          courseTitle: course.title,
          instructorName: course.instructor.name,
          issuedAt: new Date().toISOString(),
        };
        nextCertificates = [cert, ...nextCertificates];
        nextActivities = addActivity(
          nextActivities,
          'certificate',
          `Earned certificate for ${course.title}`
        );
      }

      return {
        ...prev,
        enrolledCourseIds: prev.enrolledCourseIds.includes(courseId)
          ? prev.enrolledCourseIds
          : [...prev.enrolledCourseIds, courseId],
        completedLessons: {
          ...prev.completedLessons,
          [courseId]: nextList,
        },
        certificates: nextCertificates,
        activities: nextActivities,
      };
    });
  };

  const setLastAccessedLesson = (courseId, lessonId) => {
    updateState((prev) => ({
      ...prev,
      lastLessonByCourse: {
        ...prev.lastLessonByCourse,
        [courseId]: lessonId,
      },
    }));
  };

  const recordQuizAttempt = (attempt) => {
    updateState((prev) => {
      const nextAttempt = {
        ...attempt,
        id: `quiz-${Date.now()}`,
        takenAt: new Date().toISOString(),
      };
      return {
        ...prev,
        quizHistory: [nextAttempt, ...prev.quizHistory],
        activities: addActivity(
          prev.activities,
          'quiz',
          `Scored ${attempt.score}% on ${attempt.quizTitle}`
        ),
      };
    });
  };

  const getCourseProgress = (courseId) => {
    const course = getCourseById(courseId);
    if (!course) {
      return { completedCount: 0, totalCount: 0, percentage: 0, isCompleted: false };
    }
    const allLessons = getAllLessons(course);
    const completedIds = state.completedLessons[courseId] || [];
    const totalCount = allLessons.length;
    const completedCount = completedIds.filter((id) =>
      allLessons.some((l) => l.id === id)
    ).length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    return {
      completedCount,
      totalCount,
      percentage,
      isCompleted: totalCount > 0 && completedCount === totalCount,
    };
  };

  const resetProgress = () => {
    const fresh = user?.id === 'demo-student-1' ? createDemoState() : createEmptyState();
    updateState(fresh);
  };

  const enrolledCourses = COURSES.filter((c) => state.enrolledCourseIds.includes(c.id));

  return (
    <LearningContext.Provider
      value={{
        ...state,
        enrolledCourses,
        enrollCourse,
        unenrollCourse,
        toggleLessonComplete,
        setLastAccessedLesson,
        recordQuizAttempt,
        getCourseProgress,
        resetProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used within a LearningProvider');
  return ctx;
}
