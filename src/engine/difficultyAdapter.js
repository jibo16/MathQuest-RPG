// Adaptive difficulty — adjusts per branch based on rolling accuracy

const WINDOW_SIZE = 10; // last N exercises
const ACCURACY_HIGH = 0.85; // increase difficulty above this
const ACCURACY_LOW = 0.5;   // decrease difficulty below this

export function calculateAdaptiveDifficulty(exerciseHistory, branch, currentDifficulty = 1) {
    const branchHistory = exerciseHistory
        .filter(e => e.branch === branch)
        .slice(-WINDOW_SIZE);

    if (branchHistory.length < 3) return currentDifficulty;

    const correct = branchHistory.filter(e => e.isCorrect).length;
    const accuracy = correct / branchHistory.length;

    if (accuracy >= ACCURACY_HIGH && currentDifficulty < 10) {
        return currentDifficulty + 1;
    }

    if (accuracy <= ACCURACY_LOW && currentDifficulty > 1) {
        return currentDifficulty - 1;
    }

    return currentDifficulty;
}

export function getAccuracyForBranch(exerciseHistory, branch) {
    const branchHistory = exerciseHistory.filter(e => e.branch === branch);
    if (branchHistory.length === 0) return 0;
    const correct = branchHistory.filter(e => e.isCorrect).length;
    return Math.round((correct / branchHistory.length) * 100);
}

export function getTotalExercisesForBranch(exerciseHistory, branch) {
    return exerciseHistory.filter(e => e.branch === branch).length;
}
