// Mission templates

export const missionTemplates = {
    daily: [
        { id: 'daily_solve_5', title: 'Resolvedor', description: 'Resuelve 5 ejercicios', target: 5, type: 'exercises_total', xpReward: 30, icon: '📝' },
        { id: 'daily_correct_3', title: 'Precisión', description: 'Acierta 3 ejercicios seguidos', target: 3, type: 'correct_streak', xpReward: 40, icon: '🎯' },
        { id: 'daily_branch', title: 'Explorador', description: 'Practica 2 ramas diferentes', target: 2, type: 'unique_branches', xpReward: 35, icon: '🗺️' },
        { id: 'daily_speed', title: 'Velocista', description: 'Resuelve 3 ejercicios en menos de 15s cada uno', target: 3, type: 'speed_exercises', xpReward: 45, icon: '⚡' },
        { id: 'daily_perfect', title: 'Perfeccionista', description: 'Completa una sesión sin errores', target: 1, type: 'perfect_session', xpReward: 50, icon: '⭐' },
    ],
    weekly: [
        { id: 'weekly_solve_30', title: 'Maratonista', description: 'Resuelve 30 ejercicios esta semana', target: 30, type: 'exercises_total', xpReward: 150, icon: '🏃' },
        { id: 'weekly_streak_5', title: 'Constancia', description: 'Mantén una racha de 5 días', target: 5, type: 'streak_days', xpReward: 200, icon: '🔥' },
        { id: 'weekly_branches_4', title: 'Versátil', description: 'Practica 4 ramas diferentes', target: 4, type: 'unique_branches', xpReward: 180, icon: '🌟' },
        { id: 'weekly_accuracy_80', title: 'Sabio', description: 'Mantén 80% de precisión en 20+ ejercicios', target: 80, type: 'accuracy_percent', xpReward: 250, icon: '🧠' },
        { id: 'weekly_boss', title: 'Cazador de Jefes', description: 'Derrota a un boss', target: 1, type: 'bosses_defeated', xpReward: 300, icon: '🐉' },
    ],
};

export function generateDailyMissions() {
    const today = new Date().toISOString().slice(0, 10);
    // Pick 3 random daily missions
    const shuffled = [...missionTemplates.daily].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3).map(m => ({
        ...m,
        progress: 0,
        completed: false,
        claimed: false,
        generatedDate: today,
    }));
}

export function generateWeeklyMissions() {
    const today = new Date().toISOString().slice(0, 10);
    const shuffled = [...missionTemplates.weekly].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 2).map(m => ({
        ...m,
        progress: 0,
        completed: false,
        claimed: false,
        generatedDate: today,
    }));
}
