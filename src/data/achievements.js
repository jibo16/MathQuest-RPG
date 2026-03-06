// Achievement definitions

export const achievements = [
    // Exercise milestones
    { id: 'first_exercise', title: 'Primer Paso', description: 'Resuelve tu primer ejercicio', icon: '🎓', category: 'exercises', condition: { type: 'exercises_total', target: 1 }, xpReward: 20 },
    { id: 'solve_10', title: 'Calentando', description: 'Resuelve 10 ejercicios', icon: '📝', category: 'exercises', condition: { type: 'exercises_total', target: 10 }, xpReward: 50 },
    { id: 'solve_50', title: 'En Marcha', description: 'Resuelve 50 ejercicios', icon: '🚀', category: 'exercises', condition: { type: 'exercises_total', target: 50 }, xpReward: 150 },
    { id: 'solve_100', title: 'Centurión', description: 'Resuelve 100 ejercicios', icon: '💯', category: 'exercises', condition: { type: 'exercises_total', target: 100 }, xpReward: 300 },
    { id: 'solve_500', title: 'Veterano', description: 'Resuelve 500 ejercicios', icon: '⚔️', category: 'exercises', condition: { type: 'exercises_total', target: 500 }, xpReward: 1000 },
    { id: 'solve_1000', title: 'Leyenda', description: 'Resuelve 1000 ejercicios', icon: '👑', category: 'exercises', condition: { type: 'exercises_total', target: 1000 }, xpReward: 3000 },

    // Streak achievements
    { id: 'streak_3', title: 'En Racha', description: 'Mantén una racha de 3 días', icon: '🔥', category: 'streaks', condition: { type: 'streak', target: 3 }, xpReward: 50 },
    { id: 'streak_7', title: 'Semana Perfecta', description: 'Racha de 7 días', icon: '⚡', category: 'streaks', condition: { type: 'streak', target: 7 }, xpReward: 150 },
    { id: 'streak_14', title: 'Imparable', description: 'Racha de 14 días', icon: '💎', category: 'streaks', condition: { type: 'streak', target: 14 }, xpReward: 400 },
    { id: 'streak_30', title: 'Fuerza de Voluntad', description: 'Racha de 30 días', icon: '🌟', category: 'streaks', condition: { type: 'streak', target: 30 }, xpReward: 1000 },

    // Accuracy achievements
    { id: 'perfect_5', title: 'Sin Errores', description: '5 respuestas correctas seguidas', icon: '🎯', category: 'accuracy', condition: { type: 'correct_streak', target: 5 }, xpReward: 40 },
    { id: 'perfect_10', title: 'Francotirador', description: '10 respuestas correctas seguidas', icon: '🏹', category: 'accuracy', condition: { type: 'correct_streak', target: 10 }, xpReward: 100 },
    { id: 'perfect_20', title: 'Perfección', description: '20 respuestas correctas seguidas', icon: '💫', category: 'accuracy', condition: { type: 'correct_streak', target: 20 }, xpReward: 300 },

    // Level achievements
    { id: 'level_5', title: 'Aventurero', description: 'Alcanza el nivel 5', icon: '🗡️', category: 'levels', condition: { type: 'level', target: 5 }, xpReward: 100 },
    { id: 'level_10', title: 'Maestro', description: 'Alcanza el nivel 10', icon: '🏰', category: 'levels', condition: { type: 'level', target: 10 }, xpReward: 500 },
    { id: 'level_15', title: 'Archimago', description: 'Alcanza el nivel 15', icon: '🔮', category: 'levels', condition: { type: 'level', target: 15 }, xpReward: 1500 },
    { id: 'level_20', title: 'Supremo', description: 'Alcanza el nivel 20', icon: '👑', category: 'levels', condition: { type: 'level', target: 20 }, xpReward: 5000 },

    // Branch achievements
    { id: 'all_branches', title: 'Polímata', description: 'Practica todas las ramas', icon: '🌍', category: 'branches', condition: { type: 'unique_branches', target: 8 }, xpReward: 500 },
    { id: 'branch_master', title: 'Especialista', description: 'Alcanza 90% de precisión en una rama (50+ ejercicios)', icon: '🏆', category: 'branches', condition: { type: 'branch_mastery', target: 90 }, xpReward: 800 },

    // Boss achievements
    { id: 'first_boss', title: 'Cazador', description: 'Derrota a tu primer boss', icon: '🐉', category: 'boss', condition: { type: 'bosses_defeated', target: 1 }, xpReward: 200 },
    { id: 'boss_3', title: 'Matadragones', description: 'Derrota 3 bosses', icon: '⚔️', category: 'boss', condition: { type: 'bosses_defeated', target: 3 }, xpReward: 600 },
    { id: 'all_bosses', title: 'Conquistador', description: 'Derrota a todos los bosses', icon: '🏆', category: 'boss', condition: { type: 'bosses_defeated', target: 8 }, xpReward: 2000 },

    // Speed achievements
    { id: 'speed_demon', title: 'Relámpago', description: 'Resuelve un ejercicio en menos de 5 segundos', icon: '⚡', category: 'speed', condition: { type: 'fastest_time', target: 5 }, xpReward: 60 },

    // Error bestiary
    { id: 'error_collector', title: 'Coleccionista', description: 'Registra 10 errores en el bestiario', icon: '📖', category: 'errors', condition: { type: 'errors_collected', target: 10 }, xpReward: 100 },
    { id: 'error_survivor', title: 'Aprender del Error', description: 'Corrige 5 errores del bestiario', icon: '🦋', category: 'errors', condition: { type: 'errors_corrected', target: 5 }, xpReward: 200 },
];

export function getAchievementsByCategory(category) {
    return achievements.filter(a => a.category === category);
}

export const achievementCategories = [
    { id: 'exercises', name: 'Ejercicios', icon: '📝' },
    { id: 'streaks', name: 'Rachas', icon: '🔥' },
    { id: 'accuracy', name: 'Precisión', icon: '🎯' },
    { id: 'levels', name: 'Niveles', icon: '⬆️' },
    { id: 'branches', name: 'Ramas', icon: '🌳' },
    { id: 'boss', name: 'Bosses', icon: '🐉' },
    { id: 'speed', name: 'Velocidad', icon: '⚡' },
    { id: 'errors', name: 'Errores', icon: '📖' },
];
