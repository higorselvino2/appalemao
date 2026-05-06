import { create } from 'zustand';

export type WordStatus = 'known' | 'learning' | 'struggling';

export interface VocabStat {
  status: WordStatus;
  seenCount: number;
  errorCount: number;
}

interface UserState {
  name: string;
  profilePhoto: string | null;
  targetLevel: string; // 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'
  xp: number;
  streak: number;
  lastPlayedDate: string | null;
  morningSessionDate: string | null;
  eveningSessionDate: string | null;
  completedLessons: string[]; // lesson IDs
  wordsToReview: string[]; // exercise IDs marked wrong
  
  // Weekly Words
  currentWeek: number;
  weekStartDate: string | null;
  vocabStats: Record<string, VocabStat>;

  setName: (name: string) => void;
  setProfilePhoto: (photo: string | null) => void;
  setTargetLevel: (level: string) => void;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  markWordForReview: (exerciseId: string) => void;
  unmarkWordForReview: (exerciseId: string) => void;
  updateStreak: () => void;

  updateVocabStat: (wordId: string, isCorrect: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  name: 'Estudante',
  profilePhoto: null,
  targetLevel: 'A1',
  xp: 0,
  streak: 0,
  lastPlayedDate: null,
  morningSessionDate: null,
  eveningSessionDate: null,
  completedLessons: [],
  wordsToReview: [],

  currentWeek: 1,
  weekStartDate: null,
  vocabStats: {},

  setName: (name) => set({ name }),
  setProfilePhoto: (profilePhoto) => set({ profilePhoto }),
  setTargetLevel: (targetLevel) => set({ targetLevel }),
  addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
  
  completeLesson: (lessonId) => set((state) => ({
    completedLessons: state.completedLessons.includes(lessonId) 
      ? state.completedLessons 
      : [...state.completedLessons, lessonId]
  })),

  markWordForReview: (exerciseId) => set((state) => ({
    wordsToReview: state.wordsToReview.includes(exerciseId)
      ? state.wordsToReview
      : [...state.wordsToReview, exerciseId]
  })),

  unmarkWordForReview: (exerciseId) => set((state) => ({
    wordsToReview: state.wordsToReview.filter(id => id !== exerciseId)
  })),

  updateVocabStat: (wordId, isCorrect) => set((state) => {
    const stat = state.vocabStats[wordId] || { status: 'learning', seenCount: 0, errorCount: 0 };
    const newSeen = stat.seenCount + 1;
    const newError = stat.errorCount + (isCorrect ? 0 : 1);
    let newStatus = stat.status;

    if (newSeen >= 3 && (newError / newSeen) > 0.4) {
      newStatus = 'struggling';
    } else if (newSeen >= 4 && (newError / newSeen) <= 0.2) {
      newStatus = 'known';
    } else {
      newStatus = 'learning';
    }

    return {
      vocabStats: {
        ...state.vocabStats,
        [wordId]: { status: newStatus, seenCount: newSeen, errorCount: newError }
      }
    };
  }),

  updateStreak: () => set((state) => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const hour = now.getHours();

    let newMorning = state.morningSessionDate;
    let newEvening = state.eveningSessionDate;
    let newCurrentWeek = state.currentWeek;
    let newWeekStart = state.weekStartDate;

    // Week processing
    if (!newWeekStart) {
      newWeekStart = today;
    } else {
      const start = new Date(newWeekStart);
      const diffTime = Math.abs(now.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 7) {
        newCurrentWeek = state.currentWeek + 1;
        newWeekStart = today;
      }
    }

    if (hour < 15) {
      newMorning = today;
    } else {
      newEvening = today;
    }

    if (state.lastPlayedDate === today) {
      return { morningSessionDate: newMorning, eveningSessionDate: newEvening, currentWeek: newCurrentWeek, weekStartDate: newWeekStart };
    }
    
    // Simple logic: if played yesterday, streak++, else 1.
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (state.lastPlayedDate === yesterdayStr) {
      return { streak: state.streak + 1, lastPlayedDate: today, morningSessionDate: newMorning, eveningSessionDate: newEvening, currentWeek: newCurrentWeek, weekStartDate: newWeekStart };
    } else {
      return { streak: 1, lastPlayedDate: today, morningSessionDate: newMorning, eveningSessionDate: newEvening, currentWeek: newCurrentWeek, weekStartDate: newWeekStart };
    }
  }),
}));
