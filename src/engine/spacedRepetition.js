// SM-2 Spaced Repetition Algorithm

export function calculateNextReview(quality, repetitions, previousEaseFactor, previousInterval) {
    // quality: 0-5 (0 = complete blackout, 5 = perfect response)
    let easeFactor = previousEaseFactor;
    let interval;
    let reps = repetitions;

    if (quality >= 3) {
        // Correct response
        if (reps === 0) {
            interval = 1; // 1 day
        } else if (reps === 1) {
            interval = 6; // 6 days
        } else {
            interval = Math.round(previousInterval * easeFactor);
        }
        reps += 1;
    } else {
        // Wrong or poor response — reset
        reps = 0;
        interval = 1;
    }

    // Update ease factor
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    easeFactor = Math.max(1.3, easeFactor); // Minimum ease factor

    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + interval);

    return {
        repetitions: reps,
        easeFactor: Math.round(easeFactor * 100) / 100,
        interval,
        nextReviewDate: nextReviewDate.toISOString().slice(0, 10),
    };
}

export function isDueForReview(nextReviewDate) {
    if (!nextReviewDate) return true;
    const today = new Date().toISOString().slice(0, 10);
    return nextReviewDate <= today;
}

export function qualityFromAnswer(isCorrect, timeSeconds) {
    if (!isCorrect) return 1;
    if (timeSeconds < 10) return 5;
    if (timeSeconds < 20) return 4;
    if (timeSeconds < 40) return 3;
    return 3;
}
