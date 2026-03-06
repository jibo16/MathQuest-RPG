// Player store — core player state with persistence

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getLevelFromXP, getRankName, getLevelProgress, getXPForCurrentLevel, getXPNeededForNextLevel } from '../engine/xpCalculator';
import { calculateStreak, getToday } from '../engine/streakTracker';

const AVATARS = ['🧙', '🧝', '🦸', '🥷', '🧑‍🚀', '🧑‍🔬', '🦹', '🧑‍💻', '🧑‍🎓', '🧛', '🧜', '🧞'];

const usePlayerStore = create(
    persist(
        (set, get) => ({
            // Profile
            name: '',
            avatar: '🧙',
            title: '',
            frame: '',
            isOnboarded: false,

            // XP & Level
            totalXP: 0,

            // Streaks
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: null,
            totalDaysActive: 0,

            // Session tracking
            sessionExercises: 0,
            sessionCorrect: 0,
            sessionXP: 0,
            sessionStartTime: null,
            currentCorrectStreak: 0,
            bestCorrectStreak: 0,

            // Currency
            coins: 0,

            // Skill points
            skillPoints: 0,

            // Stats
            totalExercises: 0,
            totalCorrect: 0,
            totalBossesDefeated: 0,
            fastestTime: null,

            // Branch difficulties (adaptive)
            branchDifficulties: {},

            // computed
            get level() { return getLevelFromXP(get().totalXP); },
            get rankName() { return getRankName(getLevelFromXP(get().totalXP)); },
            get levelProgress() { return getLevelProgress(get().totalXP); },
            get xpInLevel() { return getXPForCurrentLevel(get().totalXP); },
            get xpNeeded() { return getXPNeededForNextLevel(get().totalXP); },
            get accuracy() {
                const { totalExercises, totalCorrect } = get();
                return totalExercises > 0 ? Math.round((totalCorrect / totalExercises) * 100) : 0;
            },

            // Actions
            setProfile: (name, avatar) => set({ name, avatar, isOnboarded: true }),

            addXP: (amount) => {
                const state = get();
                const prevLevel = getLevelFromXP(state.totalXP);
                const newXP = state.totalXP + amount;
                const newLevel = getLevelFromXP(newXP);
                const leveledUp = newLevel > prevLevel;

                set({
                    totalXP: newXP,
                    sessionXP: state.sessionXP + amount,
                    coins: state.coins + Math.floor(amount / 2),
                    skillPoints: leveledUp ? state.skillPoints + 1 : state.skillPoints,
                });

                return { leveledUp, newLevel, xpGained: amount };
            },

            recordExercise: (isCorrect, timeSeconds) => {
                const state = get();
                set({
                    totalExercises: state.totalExercises + 1,
                    totalCorrect: state.totalCorrect + (isCorrect ? 1 : 0),
                    sessionExercises: state.sessionExercises + 1,
                    sessionCorrect: state.sessionCorrect + (isCorrect ? 1 : 0),
                    currentCorrectStreak: isCorrect ? state.currentCorrectStreak + 1 : 0,
                    bestCorrectStreak: isCorrect
                        ? Math.max(state.bestCorrectStreak, state.currentCorrectStreak + 1)
                        : state.bestCorrectStreak,
                    fastestTime: isCorrect
                        ? (state.fastestTime === null ? timeSeconds : Math.min(state.fastestTime, timeSeconds))
                        : state.fastestTime,
                });
            },

            updateStreak: () => {
                const state = get();
                const { streak, isNewDay } = calculateStreak(state.lastActiveDate, state.currentStreak);
                if (isNewDay) {
                    set({
                        currentStreak: streak,
                        longestStreak: Math.max(state.longestStreak, streak),
                        lastActiveDate: getToday(),
                        totalDaysActive: state.totalDaysActive + 1,
                    });
                }
                return { streak, isNewDay };
            },

            startSession: () => set({
                sessionExercises: 0,
                sessionCorrect: 0,
                sessionXP: 0,
                sessionStartTime: Date.now(),
            }),

            setBranchDifficulty: (branch, difficulty) => {
                const state = get();
                set({
                    branchDifficulties: { ...state.branchDifficulties, [branch]: difficulty },
                });
            },

            getBranchDifficulty: (branch) => {
                return get().branchDifficulties[branch] || 1;
            },

            spendCoins: (amount) => {
                const state = get();
                if (state.coins < amount) return false;
                set({ coins: state.coins - amount });
                return true;
            },

            spendSkillPoint: () => {
                const state = get();
                if (state.skillPoints < 1) return false;
                set({ skillPoints: state.skillPoints - 1 });
                return true;
            },

            setTitle: (title) => set({ title }),
            setFrame: (frame) => set({ frame }),
            setAvatar: (avatar) => set({ avatar }),

            incrementBossesDefeated: () => set(s => ({ totalBossesDefeated: s.totalBossesDefeated + 1 })),

            resetAll: () => set({
                name: '', avatar: '🧙', title: '', frame: '', isOnboarded: false,
                totalXP: 0, currentStreak: 0, longestStreak: 0, lastActiveDate: null,
                totalDaysActive: 0, sessionExercises: 0, sessionCorrect: 0, sessionXP: 0,
                sessionStartTime: null, currentCorrectStreak: 0, bestCorrectStreak: 0,
                coins: 0, skillPoints: 0, totalExercises: 0, totalCorrect: 0,
                totalBossesDefeated: 0, fastestTime: null, branchDifficulties: {},
            }),
        }),
        { name: 'mathquest-player' }
    )
);

export { AVATARS };
export default usePlayerStore;
