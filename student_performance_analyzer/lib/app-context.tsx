'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Subject {
  id: string;
  name: string;
  color: string;
  description: string;
  targetHoursPerWeek: number;
}

export interface StudySession {
  id: string;
  subjectId: string;
  date: string;
  duration: number; // in minutes
  notes: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string | null;
}

interface AppContextType {
  subjects: Subject[];
  sessions: StudySession[];
  streaks: StreakData;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  deleteSubject: (id: string) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  addSession: (session: Omit<StudySession, 'id'>) => void;
  deleteSession: (id: string) => void;
  getSubjectStats: (subjectId: string) => { totalHours: number; sessionCount: number };
  getTotalStats: () => { totalHours: number; sessionCount: number; avgDifficulty: number };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial mock data
const INITIAL_SUBJECTS: Subject[] = [
  {
    id: '1',
    name: 'Mathematics',
    color: '#6B5BFF',
    description: 'Algebra, Calculus, and Statistics',
    targetHoursPerWeek: 8,
  },
  {
    id: '2',
    name: 'Physics',
    color: '#00D9FF',
    description: 'Mechanics and Thermodynamics',
    targetHoursPerWeek: 6,
  },
  {
    id: '3',
    name: 'Chemistry',
    color: '#FF6B9D',
    description: 'Organic and Inorganic Chemistry',
    targetHoursPerWeek: 5,
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [sessions, setSessions] = useState<StudySession[]>([
    {
      id: '1',
      subjectId: '1',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 120,
      notes: 'Reviewed quadratic equations',
      difficulty: 'medium',
    },
    {
      id: '2',
      subjectId: '2',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 90,
      notes: 'Newton\'s laws and motion',
      difficulty: 'hard',
    },
    {
      id: '3',
      subjectId: '3',
      date: new Date().toISOString().split('T')[0],
      duration: 60,
      notes: 'Bonding and molecular structure',
      difficulty: 'easy',
    },
  ]);
  const [streaks, setStreaks] = useState<StreakData>({
    currentStreak: 3,
    longestStreak: 7,
    lastStudyDate: new Date().toISOString().split('T')[0],
  });

  const addSubject = useCallback((subject: Omit<Subject, 'id'>) => {
    const newSubject: Subject = {
      ...subject,
      id: Math.random().toString(36).substr(2, 9),
    };
    setSubjects((prev) => [...prev, newSubject]);
  }, []);

  const deleteSubject = useCallback((id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    setSessions((prev) => prev.filter((s) => s.subjectId !== id));
  }, []);

  const updateSubject = useCallback((id: string, updates: Partial<Subject>) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  }, []);

  const addSession = useCallback((session: Omit<StudySession, 'id'>) => {
    const newSession: StudySession = {
      ...session,
      id: Math.random().toString(36).substr(2, 9),
    };
    setSessions((prev) => [...prev, newSession]);
    
    // Update streak
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const isNewDay = session.date !== streaks.lastStudyDate && session.date === today;
    
    if (isNewDay) {
      if (streaks.lastStudyDate === yesterday) {
        setStreaks((prev) => ({
          ...prev,
          currentStreak: prev.currentStreak + 1,
          longestStreak: Math.max(prev.longestStreak, prev.currentStreak + 1),
          lastStudyDate: today,
        }));
      } else {
        setStreaks((prev) => ({
          ...prev,
          currentStreak: 1,
          lastStudyDate: today,
        }));
      }
    }
  }, [streaks.lastStudyDate, streaks.currentStreak, streaks.longestStreak]);

  const deleteSession = useCallback((id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const getSubjectStats = useCallback((subjectId: string) => {
    const subjectSessions = sessions.filter((s) => s.subjectId === subjectId);
    const totalHours = subjectSessions.reduce((sum, s) => sum + s.duration / 60, 0);
    return {
      totalHours: Math.round(totalHours * 10) / 10,
      sessionCount: subjectSessions.length,
    };
  }, [sessions]);

  const getTotalStats = useCallback(() => {
    const totalHours = sessions.reduce((sum, s) => sum + s.duration / 60, 0);
    const difficultyScore = sessions.reduce((sum, s) => {
      const score = s.difficulty === 'easy' ? 1 : s.difficulty === 'medium' ? 2 : 3;
      return sum + score;
    }, 0);
    return {
      totalHours: Math.round(totalHours * 10) / 10,
      sessionCount: sessions.length,
      avgDifficulty: Math.round((difficultyScore / sessions.length) * 10) / 10,
    };
  }, [sessions]);

  const value: AppContextType = {
    subjects,
    sessions,
    streaks,
    addSubject,
    deleteSubject,
    updateSubject,
    addSession,
    deleteSession,
    getSubjectStats,
    getTotalStats,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within AppProvider');
  }
  return context;
}
