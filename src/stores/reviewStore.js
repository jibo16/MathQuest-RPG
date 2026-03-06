// Review store — spaced repetition queue

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateNextReview, isDueForReview } from '../engine/spacedRepetition';

const useReviewStore = create(
    persist(
        (set, get) => ({
            items: [], // { id, exerciseData, repetitions, easeFactor, interval, nextReviewDate }

            addToReview: (exercise) => {
                const state = get();
                // Don't add duplicates
                const exists = state.items.find(i => i.exerciseData.question === exercise.question);
                if (exists) return;

                set({
                    items: [...state.items, {
                        id: `review-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        exerciseData: exercise,
                        repetitions: 0,
                        easeFactor: 2.5,
                        interval: 0,
                        nextReviewDate: new Date().toISOString().slice(0, 10),
                    }],
                });
            },

            updateReview: (itemId, quality) => {
                set({
                    items: get().items.map(item => {
                        if (item.id !== itemId) return item;
                        const result = calculateNextReview(
                            quality,
                            item.repetitions,
                            item.easeFactor,
                            item.interval
                        );
                        return { ...item, ...result };
                    }),
                });
            },

            getDueItems: () => {
                return get().items.filter(i => isDueForReview(i.nextReviewDate));
            },

            getDueCount: () => {
                return get().items.filter(i => isDueForReview(i.nextReviewDate)).length;
            },

            getTotalItems: () => get().items.length,
        }),
        { name: 'mathquest-reviews' }
    )
);

export default useReviewStore;
