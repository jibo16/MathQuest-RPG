// Mission store — daily/weekly missions

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateDailyMissions, generateWeeklyMissions } from '../data/missions';

const useMissionStore = create(
    persist(
        (set, get) => ({
            dailyMissions: [],
            weeklyMissions: [],
            lastDailyReset: null,
            lastWeeklyReset: null,
            completedMissionsTotal: 0,

            initMissions: () => {
                const today = new Date().toISOString().slice(0, 10);
                const state = get();

                if (state.lastDailyReset !== today) {
                    set({
                        dailyMissions: generateDailyMissions(),
                        lastDailyReset: today,
                    });
                }

                // Weekly reset on Monday
                const now = new Date();
                const monday = new Date(now);
                monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
                const weekStart = monday.toISOString().slice(0, 10);

                if (state.lastWeeklyReset !== weekStart) {
                    set({
                        weeklyMissions: generateWeeklyMissions(),
                        lastWeeklyReset: weekStart,
                    });
                }
            },

            updateMissionProgress: (type, value = 1) => {
                const state = get();
                const updateMissions = (missions) =>
                    missions.map(m => {
                        if (m.completed || m.type !== type) return m;
                        const newProgress = Math.min(m.progress + value, m.target);
                        return {
                            ...m,
                            progress: newProgress,
                            completed: newProgress >= m.target,
                        };
                    });

                set({
                    dailyMissions: updateMissions(state.dailyMissions),
                    weeklyMissions: updateMissions(state.weeklyMissions),
                });
            },

            claimMission: (missionId) => {
                const state = get();
                let xpReward = 0;

                const claimFrom = (missions) =>
                    missions.map(m => {
                        if (m.id === missionId && m.completed && !m.claimed) {
                            xpReward = m.xpReward;
                            return { ...m, claimed: true };
                        }
                        return m;
                    });

                set({
                    dailyMissions: claimFrom(state.dailyMissions),
                    weeklyMissions: claimFrom(state.weeklyMissions),
                    completedMissionsTotal: state.completedMissionsTotal + (xpReward > 0 ? 1 : 0),
                });

                return xpReward;
            },

            getAllMissions: () => {
                const state = get();
                return [...state.dailyMissions, ...state.weeklyMissions];
            },

            getActiveMissionsCount: () => {
                const state = get();
                return [...state.dailyMissions, ...state.weeklyMissions]
                    .filter(m => !m.completed).length;
            },

            getClaimableMissionsCount: () => {
                const state = get();
                return [...state.dailyMissions, ...state.weeklyMissions]
                    .filter(m => m.completed && !m.claimed).length;
            },
        }),
        { name: 'mathquest-missions' }
    )
);

export default useMissionStore;
