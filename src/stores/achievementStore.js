// Achievement store

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAchievementStore = create(
    persist(
        (set, get) => ({
            unlockedAchievements: [], // array of achievement IDs
            recentUnlock: null, // for popup

            unlockAchievement: (achievementId) => {
                const state = get();
                if (state.unlockedAchievements.includes(achievementId)) return false;
                set({
                    unlockedAchievements: [...state.unlockedAchievements, achievementId],
                    recentUnlock: achievementId,
                });
                return true;
            },

            isUnlocked: (achievementId) => {
                return get().unlockedAchievements.includes(achievementId);
            },

            clearRecentUnlock: () => set({ recentUnlock: null }),

            getUnlockedCount: () => get().unlockedAchievements.length,
        }),
        { name: 'mathquest-achievements' }
    )
);

export default useAchievementStore;
