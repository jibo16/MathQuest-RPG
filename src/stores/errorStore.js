// Error bestiary store

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useErrorStore = create(
    persist(
        (set, get) => ({
            errors: [], // { id, branch, question, correctAnswer, userAnswer, timestamp, corrected }

            addError: (entry) => {
                const state = get();
                set({
                    errors: [...state.errors, {
                        id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        ...entry,
                        timestamp: Date.now(),
                        corrected: false,
                        reviewCount: 0,
                    }],
                });
            },

            markCorrected: (errorId) => {
                set({
                    errors: get().errors.map(e =>
                        e.id === errorId ? { ...e, corrected: true, reviewCount: e.reviewCount + 1 } : e
                    ),
                });
            },

            getErrorsByBranch: (branch) => {
                return get().errors.filter(e => e.branch === branch);
            },

            getUncorrectedErrors: () => {
                return get().errors.filter(e => !e.corrected);
            },

            getTotalErrors: () => get().errors.length,
            getCorrectedCount: () => get().errors.filter(e => e.corrected).length,
        }),
        { name: 'mathquest-errors' }
    )
);

export default useErrorStore;
