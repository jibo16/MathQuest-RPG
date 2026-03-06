import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Lightbulb, SkipForward, CheckCircle2, XCircle, Zap } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import useExerciseStore from '../stores/exerciseStore';
import useErrorStore from '../stores/errorStore';
import useMissionStore from '../stores/missionStore';
import useReviewStore from '../stores/reviewStore';
import useAchievementStore from '../stores/achievementStore';
import { generateExercise, checkAnswer, BRANCHES } from '../engine/mathGenerator';
import { calculateXP, getLevelFromXP } from '../engine/xpCalculator';
import { calculateAdaptiveDifficulty } from '../engine/difficultyAdapter';
import { branches, getUnlockedBranches } from '../data/branches';
import { achievements } from '../data/achievements';
import XPBar from '../components/XPBar';
import './Exercise.css';

export default function Exercise() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preselectedBranch = searchParams.get('branch');

    // Select only specific fields from stores — never use the entire store
    const totalXP = usePlayerStore(s => s.totalXP);
    const currentCorrectStreak = usePlayerStore(s => s.currentCorrectStreak);
    const currentStreak = usePlayerStore(s => s.currentStreak);
    const totalExercises = usePlayerStore(s => s.totalExercises);
    const getBranchDifficulty = usePlayerStore(s => s.getBranchDifficulty);
    const setBranchDifficulty = usePlayerStore(s => s.setBranchDifficulty);
    const recordExercise = usePlayerStore(s => s.recordExercise);
    const addXP = usePlayerStore(s => s.addXP);

    const exerciseHistory = useExerciseStore(s => s.history);
    const setCurrentExercise = useExerciseStore(s => s.setCurrentExercise);
    const addToHistory = useExerciseStore(s => s.addToHistory);
    const getElapsedTime = useExerciseStore(s => s.getElapsedTime);

    const addError = useErrorStore(s => s.addError);
    const errorCount = useErrorStore(s => s.errors.length);

    const updateMissionProgress = useMissionStore(s => s.updateMissionProgress);

    const addToReview = useReviewStore(s => s.addToReview);

    const unlockAchievement = useAchievementStore(s => s.unlockAchievement);
    const isAchievementUnlocked = useAchievementStore(s => s.isUnlocked);

    const level = getLevelFromXP(totalXP);
    const unlocked = getUnlockedBranches(level);

    const [selectedBranch, setSelectedBranch] = useState(preselectedBranch || (unlocked[0]?.id ?? 'arithmetic'));
    const [exercise, setExercise] = useState(null);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [showHint, setShowHint] = useState(false);
    const [exerciseCount, setExerciseCount] = useState(0);
    const [showBranchPicker, setShowBranchPicker] = useState(!preselectedBranch);
    const initialized = useRef(false);

    // Generate an exercise for the given branch
    const createExercise = useCallback((branchId) => {
        const difficulty = getBranchDifficulty(branchId);
        const newDifficulty = calculateAdaptiveDifficulty(exerciseHistory, branchId, difficulty);
        if (newDifficulty !== difficulty) setBranchDifficulty(branchId, newDifficulty);

        const ex = generateExercise(branchId, newDifficulty);
        setExercise(ex);
        setUserAnswer('');
        setFeedback(null);
        setShowHint(false);
        setCurrentExercise(ex);
    }, [exerciseHistory, getBranchDifficulty, setBranchDifficulty, setCurrentExercise]);

    // Handle preselected branch or auto-start
    useEffect(() => {
        if (preselectedBranch && !initialized.current) {
            initialized.current = true;
            setShowBranchPicker(false);
            createExercise(preselectedBranch);
        }
    }, [preselectedBranch, createExercise]);

    const startPractice = (branchId) => {
        setSelectedBranch(branchId);
        setShowBranchPicker(false);
        setExerciseCount(0);
        initialized.current = true;
        createExercise(branchId);
    };

    const generateNext = useCallback(() => {
        createExercise(selectedBranch);
    }, [selectedBranch, createExercise]);

    const handleSubmit = () => {
        if (!exercise || feedback) return;

        const timeSeconds = getElapsedTime();
        const isCorrect = checkAnswer(exercise, userAnswer);
        const isFirstTry = !showHint;

        const xpGained = isCorrect ? calculateXP({
            difficulty: exercise.difficulty,
            isCorrect,
            streakCount: currentCorrectStreak,
            timeSeconds,
            isFirstTry,
        }) : 0;

        // Record
        recordExercise(isCorrect, timeSeconds);
        addToHistory({
            ...exercise,
            isCorrect,
            timeSeconds,
            userAnswer: parseFloat(userAnswer),
        });

        if (isCorrect) {
            const result = addXP(xpGained);
            setFeedback({
                correct: true,
                xp: xpGained,
                message: result.leveledUp ? `¡NIVEL ${result.newLevel}! 🎉` : '¡Correcto! 🎉',
                levelUp: result.leveledUp,
            });
        } else {
            // Add to error bestiary
            addError({
                branch: exercise.branch,
                question: exercise.question,
                correctAnswer: exercise.answer,
                userAnswer: parseFloat(userAnswer),
            });
            // Add to review queue
            addToReview(exercise);

            setFeedback({
                correct: false,
                xp: 0,
                message: `Respuesta: ${exercise.answer}`,
            });
        }

        // Update missions
        updateMissionProgress('exercises_total', 1);
        if (isCorrect) {
            updateMissionProgress('correct_streak', 1);
            if (timeSeconds < 15) updateMissionProgress('speed_exercises', 1);
        }

        // Check achievements
        const totalEx = totalExercises + 1;
        const correctStreak = isCorrect ? currentCorrectStreak + 1 : 0;

        achievements.forEach(a => {
            if (isAchievementUnlocked(a.id)) return;
            let shouldUnlock = false;

            switch (a.condition.type) {
                case 'exercises_total': shouldUnlock = totalEx >= a.condition.target; break;
                case 'streak': shouldUnlock = currentStreak >= a.condition.target; break;
                case 'correct_streak': shouldUnlock = correctStreak >= a.condition.target; break;
                case 'level': shouldUnlock = getLevelFromXP(totalXP) >= a.condition.target; break;
                case 'fastest_time': shouldUnlock = isCorrect && timeSeconds <= a.condition.target; break;
                case 'errors_collected': shouldUnlock = errorCount >= a.condition.target; break;
            }

            if (shouldUnlock) {
                unlockAchievement(a.id);
                addXP(a.xpReward);
            }
        });

        setExerciseCount(c => c + 1);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            if (feedback) generateNext();
            else handleSubmit();
        }
    };

    if (showBranchPicker) {
        return (
            <div className="page">
                <div className="container">
                    <button className="btn btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 'var(--space-md)' }}>
                        <ArrowLeft size={18} /> Volver
                    </button>
                    <h1 className="page-title">Elige una rama</h1>
                    <div className="branch-picker-grid">
                        {unlocked.map(b => (
                            <button
                                key={b.id}
                                className="branch-picker-card card"
                                style={{ '--branch-color': b.color }}
                                onClick={() => startPractice(b.id)}
                            >
                                <span className="branch-picker-icon">{b.icon}</span>
                                <h3 className="branch-picker-name">{b.name}</h3>
                                <p className="branch-picker-desc">{b.description}</p>
                                <span className="badge" style={{ background: `color-mix(in srgb, ${b.color} 20%, transparent)`, color: b.color }}>
                                    Nv.{getBranchDifficulty(b.id)}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (!exercise) {
        // Don't call startPractice during render — show a loading state
        return (
            <div className="page flex-center" style={{ minHeight: '60vh' }}>
                <div className="text-center">
                    <span style={{ fontSize: '3rem' }} className="animate-pulse">🔮</span>
                    <p className="text-secondary" style={{ marginTop: 'var(--space-md)' }}>Generando ejercicio...</p>
                </div>
            </div>
        );
    }

    const branchData = branches.find(b => b.id === selectedBranch);

    return (
        <div className="page exercise-page">
            <div className="container">
                {/* Top bar */}
                <div className="exercise-topbar">
                    <button className="btn btn-sm" onClick={() => {
                        if (exerciseCount > 0) navigate('/summary');
                        else navigate('/');
                    }}>
                        <ArrowLeft size={18} />
                        {exerciseCount > 0 ? 'Terminar' : 'Volver'}
                    </button>
                    <div className="exercise-info">
                        <span style={{ color: branchData?.color }}>{branchData?.icon} {branchData?.name}</span>
                        <span className="text-muted text-sm">#{exerciseCount + 1} · Dif.{exercise.difficulty}</span>
                    </div>
                    <XPBar compact />
                </div>

                {/* Exercise card */}
                <div className={`exercise-card card ${feedback ? (feedback.correct ? 'exercise-correct' : 'exercise-wrong') : ''}`}>
                    <div className="exercise-question">
                        <h2>{exercise.question}</h2>
                    </div>

                    <div className="exercise-input-area">
                        <input
                            type="number"
                            step="any"
                            className="exercise-input"
                            placeholder="Tu respuesta..."
                            value={userAnswer}
                            onChange={e => setUserAnswer(e.target.value)}
                            onKeyDown={handleKeyDown}
                            disabled={!!feedback}
                            autoFocus
                        />

                        {!feedback && (
                            <div className="exercise-actions">
                                <button className="btn btn-sm" onClick={() => setShowHint(true)} disabled={showHint}>
                                    <Lightbulb size={16} /> Pista
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleSubmit}
                                    disabled={!userAnswer}
                                >
                                    Responder
                                </button>
                            </div>
                        )}
                    </div>

                    {showHint && !feedback && (
                        <div className="exercise-hint animate-slide-up">
                            💡 {exercise.hint}
                        </div>
                    )}

                    {feedback && (
                        <div className={`exercise-feedback animate-scale-in ${feedback.correct ? 'feedback-correct' : 'feedback-wrong'}`}>
                            <div className="feedback-icon">
                                {feedback.correct ? <CheckCircle2 size={40} /> : <XCircle size={40} />}
                            </div>
                            <div className="feedback-text">
                                <span className="feedback-message">{feedback.message}</span>
                                {feedback.xp > 0 && (
                                    <span className="feedback-xp">
                                        <Zap size={16} /> +{feedback.xp} XP
                                    </span>
                                )}
                            </div>
                            <button className="btn btn-primary" onClick={generateNext}>
                                Siguiente <SkipForward size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
