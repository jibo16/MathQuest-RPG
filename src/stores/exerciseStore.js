// Exercise store — exercise history and current exercise state

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useExerciseStore = create(
    persist(
        (set, get) => ({
            history: [], // { id, branch, difficulty, isCorrect, timeSeconds, timestamp, question, answer, userAnswer }
            currentExercise: null,
            exerciseStartTime: null,

            setCurrentExercise: (exercise) => set({
                currentExercise: exercise,
                exerciseStartTime: Date.now(),
            }),

            addToHistory: (entry) => {
                const state = get();
                set({
                    history: [...state.history, { ...entry, timestamp: Date.now() }],
                });
            },

            getHistoryForBranch: (branch) => {
                return get().history.filter(e => e.branch === branch);
            },

            getRecentHistory: (count = 20) => {
                return get().history.slice(-count);
            },

            getTodayHistory: () => {
                const today = new Date().toISOString().slice(0, 10);
                return get().history.filter(e =>
                    new Date(e.timestamp).toISOString().slice(0, 10) === today
                );
            },

            getElapsedTime: () => {
                const start = get().exerciseStartTime;
                if (!start) return 0;
                return Math.floor((Date.now() - start) / 1000);
            },

            clearCurrent: () => set({ currentExercise: null, exerciseStartTime: null }),

            // Stats helpers
            getAccuracyByBranch: () => {
                const history = get().history;
                const branches = {};
                history.forEach(e => {
                    if (!branches[e.branch]) branches[e.branch] = { correct: 0, total: 0 };
                    branches[e.branch].total++;
                    if (e.isCorrect) branches[e.branch].correct++;
                });
                const result = {};
                Object.keys(branches).forEach(b => {
                    result[b] = Math.round((branches[b].correct / branches[b].total) * 100);
                });
                return result;
            },

            getExercisesPerDay: (days = 7) => {
                const history = get().history;
                const result = [];
                for (let i = days - 1; i >= 0; i--) {
                    const d = new Date();
                    d.setDate(d.getDate() - i);
                    const dateStr = d.toISOString().slice(0, 10);
                    const dayExercises = history.filter(e =>
                        new Date(e.timestamp).toISOString().slice(0, 10) === dateStr
                    );
                    result.push({
                        date: dateStr,
                        label: d.toLocaleDateString('es', { weekday: 'short' }),
                        total: dayExercises.length,
                        correct: dayExercises.filter(e => e.isCorrect).length,
                    });
                }
                return result;
            },
        }),
        { name: 'mathquest-exercises' }
    )
);

export default useExerciseStore;
