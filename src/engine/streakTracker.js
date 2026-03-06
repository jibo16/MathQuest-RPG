// Daily streak tracking

export function getToday() {
    return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

export function getYesterday() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().slice(0, 10);
}

export function calculateStreak(lastActiveDate, currentStreak) {
    const today = getToday();
    const yesterday = getYesterday();

    if (lastActiveDate === today) {
        // Already active today
        return { streak: currentStreak, isNewDay: false };
    }

    if (lastActiveDate === yesterday) {
        // Consecutive day
        return { streak: currentStreak + 1, isNewDay: true };
    }

    if (!lastActiveDate) {
        // First ever session
        return { streak: 1, isNewDay: true };
    }

    // Streak broken
    return { streak: 1, isNewDay: true, streakBroken: true };
}

export function getStreakMessage(streak) {
    if (streak >= 30) return '🔥 ¡Racha LEGENDARIA! ¡Imparable!';
    if (streak >= 14) return '🔥 ¡Racha ÉPICA! ¡2 semanas seguidas!';
    if (streak >= 7) return '🔥 ¡Una semana completa! ¡Increíble!';
    if (streak >= 3) return '🔥 ¡Gran racha! ¡Sigue así!';
    if (streak >= 1) return '🔥 ¡Racha iniciada!';
    return 'Comienza tu racha hoy';
}

export function getStreakEmoji(streak) {
    if (streak >= 30) return '🌟';
    if (streak >= 14) return '💎';
    if (streak >= 7) return '⚡';
    if (streak >= 3) return '🔥';
    if (streak >= 1) return '✨';
    return '💤';
}
