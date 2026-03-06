// Boss store

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useBossStore = create(
    persist(
        (set, get) => ({
            defeatedBosses: [], // array of boss IDs
            currentBossFight: null, // { bossId, currentHP, maxHP, exercisesLeft, startTime, exercises: [] }

            startBossFight: (boss) => {
                set({
                    currentBossFight: {
                        bossId: boss.id,
                        currentHP: boss.hp,
                        maxHP: boss.hp,
                        exercisesLeft: boss.exerciseCount,
                        startTime: Date.now(),
                        timeLimit: boss.timeLimit * 1000,
                        exercises: [],
                        branch: boss.branch,
                        difficulty: boss.difficulty,
                    },
                });
            },

            hitBoss: (damage = 1) => {
                const state = get();
                if (!state.currentBossFight) return null;

                const newHP = Math.max(0, state.currentBossFight.currentHP - damage);
                const newFight = {
                    ...state.currentBossFight,
                    currentHP: newHP,
                    exercisesLeft: state.currentBossFight.exercisesLeft - 1,
                };

                set({ currentBossFight: newFight });
                return newFight;
            },

            defeatBoss: (bossId) => {
                const state = get();
                if (!state.defeatedBosses.includes(bossId)) {
                    set({
                        defeatedBosses: [...state.defeatedBosses, bossId],
                        currentBossFight: null,
                    });
                }
            },

            endBossFight: () => set({ currentBossFight: null }),

            isBossDefeated: (bossId) => get().defeatedBosses.includes(bossId),

            getDefeatedCount: () => get().defeatedBosses.length,
        }),
        { name: 'mathquest-bosses' }
    )
);

export default useBossStore;
