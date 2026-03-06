// XP calculation and level system

// Level thresholds (cumulative XP needed)
const LEVEL_THRESHOLDS = [
    0,      // Level 1
    100,    // Level 2
    250,    // Level 3
    500,    // Level 4
    850,    // Level 5
    1300,   // Level 6
    1900,   // Level 7
    2700,   // Level 8
    3700,   // Level 9
    5000,   // Level 10
    6500,   // Level 11
    8500,   // Level 12
    11000,  // Level 13
    14000,  // Level 14
    18000,  // Level 15
    23000,  // Level 16
    29000,  // Level 17
    36000,  // Level 18
    44000,  // Level 19
    55000,  // Level 20
];

const RANK_NAMES = [
    'Novato',
    'Aprendiz',
    'Estudiante',
    'Practicante',
    'Explorador',
    'Aventurero',
    'Guerrero',
    'Campeón',
    'Héroe',
    'Maestro',
    'Gran Maestro',
    'Sabio',
    'Archimago',
    'Legendario',
    'Mítico',
    'Divino',
    'Cósmico',
    'Eterno',
    'Trascendente',
    'Supremo',
];

const RANK_COLORS = [
    '#9ca3af', // gray
    '#a78bfa', // purple light
    '#8b5cf6', // purple
    '#60a5fa', // blue
    '#22d3ee', // cyan
    '#34d399', // emerald
    '#fbbf24', // gold
    '#fb923c', // orange
    '#fb7185', // rose
    '#ef4444', // red
    '#8b5cf6', // purple
    '#06b6d4', // cyan
    '#f59e0b', // amber
    '#ec4899', // pink
    '#14b8a6', // teal
    '#a855f7', // violet
    '#f43f5e', // rose
    '#eab308', // yellow
    '#6366f1', // indigo
    '#dc2626', // deep red
];

export function calculateXP({ difficulty, isCorrect, streakCount, timeSeconds, isFirstTry }) {
    if (!isCorrect) return 0;

    const baseXP = 10;
    const difficultyMultiplier = 1 + (difficulty - 1) * 0.3; // 1.0 to 3.7
    const streakMultiplier = 1 + Math.min(streakCount, 10) * 0.05; // up to 1.5
    const speedBonus = timeSeconds < 10 ? 1.5 : timeSeconds < 20 ? 1.2 : 1.0;
    const firstTryBonus = isFirstTry ? 1.3 : 1.0;

    const totalXP = Math.round(baseXP * difficultyMultiplier * streakMultiplier * speedBonus * firstTryBonus);
    return totalXP;
}

export function getLevelFromXP(totalXP) {
    let level = 1;
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
        if (totalXP >= LEVEL_THRESHOLDS[i]) {
            level = i + 1;
            break;
        }
    }
    return Math.min(level, LEVEL_THRESHOLDS.length);
}

export function getXPForCurrentLevel(totalXP) {
    const level = getLevelFromXP(totalXP);
    const currentThreshold = LEVEL_THRESHOLDS[level - 1] || 0;
    return totalXP - currentThreshold;
}

export function getXPNeededForNextLevel(totalXP) {
    const level = getLevelFromXP(totalXP);
    if (level >= LEVEL_THRESHOLDS.length) return 0; // Max level
    const currentThreshold = LEVEL_THRESHOLDS[level - 1] || 0;
    const nextThreshold = LEVEL_THRESHOLDS[level] || currentThreshold;
    return nextThreshold - currentThreshold;
}

export function getLevelProgress(totalXP) {
    const xpInLevel = getXPForCurrentLevel(totalXP);
    const xpNeeded = getXPNeededForNextLevel(totalXP);
    if (xpNeeded === 0) return 1; // Max level
    return Math.min(xpInLevel / xpNeeded, 1);
}

export function getRankName(level) {
    return RANK_NAMES[Math.min(level - 1, RANK_NAMES.length - 1)];
}

export function getRankColor(level) {
    return RANK_COLORS[Math.min(level - 1, RANK_COLORS.length - 1)];
}

export { LEVEL_THRESHOLDS, RANK_NAMES };
