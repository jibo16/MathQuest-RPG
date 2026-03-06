import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Skull, Timer, Heart } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import useBossStore from '../stores/bossStore';
import useExerciseStore from '../stores/exerciseStore';
import useMissionStore from '../stores/missionStore';
import { getLevelFromXP } from '../engine/xpCalculator';
import { generateExercise, checkAnswer } from '../engine/mathGenerator';
import { calculateXP } from '../engine/xpCalculator';
import { bosses, getAvailableBosses } from '../data/bosses';
import './BossFight.css';

export default function BossFight() {
    const navigate = useNavigate();
    const player = usePlayerStore();
    const bossStore = useBossStore();
    const exerciseStore = useExerciseStore();
    const missionStore = useMissionStore();
    const level = getLevelFromXP(player.totalXP);

    const [phase, setPhase] = useState('select'); // select, fight, victory, defeat
    const [currentBoss, setCurrentBoss] = useState(null);
    const [exercise, setExercise] = useState(null);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [timeLeft, setTimeLeft] = useState(0);
    const [bossHP, setBossHP] = useState(0);
    const [maxHP, setMaxHP] = useState(0);

    const available = getAvailableBosses(level, exerciseStore.history, bossStore.defeatedBosses);
    const defeated = bosses.filter(b => bossStore.defeatedBosses.includes(b.id));

    const startFight = (boss) => {
        setCurrentBoss(boss);
        setBossHP(boss.hp);
        setMaxHP(boss.hp);
        setTimeLeft(boss.timeLimit);
        setPhase('fight');
        bossStore.startBossFight(boss);
        generateBossExercise(boss);
    };

    const generateBossExercise = (boss) => {
        const ex = generateExercise(boss.branch, boss.difficulty);
        setExercise(ex);
        setUserAnswer('');
        setFeedback(null);
        exerciseStore.setCurrentExercise(ex);
    };

    // Timer
    useEffect(() => {
        if (phase !== 'fight' || timeLeft <= 0) return;
        const t = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setPhase('defeat');
                    bossStore.endBossFight();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(t);
    }, [phase, timeLeft]);

    const handleSubmit = () => {
        if (!exercise || feedback) return;
        const isCorrect = checkAnswer(exercise, userAnswer);
        const timeSeconds = exerciseStore.getElapsedTime();

        player.recordExercise(isCorrect, timeSeconds);
        exerciseStore.addToHistory({ ...exercise, isCorrect, timeSeconds, userAnswer: parseFloat(userAnswer) });

        if (isCorrect) {
            const newHP = bossHP - 1;
            setBossHP(newHP);
            const xp = calculateXP({ difficulty: exercise.difficulty, isCorrect: true, streakCount: 0, timeSeconds, isFirstTry: true });
            player.addXP(xp);

            if (newHP <= 0) {
                // Victory!
                bossStore.defeatBoss(currentBoss.id);
                player.addXP(currentBoss.xpReward);
                player.incrementBossesDefeated();
                missionStore.updateMissionProgress('bosses_defeated', 1);
                setPhase('victory');
                return;
            }
            setFeedback({ correct: true, message: '¡Golpe crítico! 💥' });
        } else {
            setFeedback({ correct: false, message: `Fallo. La respuesta era ${exercise.answer}` });
        }

        setTimeout(() => {
            generateBossExercise(currentBoss);
        }, 1500);
    };

    if (phase === 'select') {
        return (
            <div className="page">
                <div className="container">
                    <h1 className="page-title">⚔️ Boss Fights</h1>
                    <p className="page-subtitle">Derrota a los guardianes de cada rama</p>

                    {available.length > 0 && (
                        <section style={{ marginBottom: 'var(--space-2xl)' }}>
                            <h3 className="section-title">Disponibles</h3>
                            <div className="boss-grid">
                                {available.map(b => (
                                    <div key={b.id} className="boss-card card" style={{ '--boss-color': b.color }} onClick={() => startFight(b)}>
                                        <span className="boss-card-icon">{b.icon}</span>
                                        <h3 className="boss-card-name">{b.name}</h3>
                                        <p className="boss-card-title">{b.title}</p>
                                        <p className="boss-card-desc">{b.description}</p>
                                        <div className="boss-card-stats">
                                            <span>❤️ {b.hp} HP</span>
                                            <span>⏱️ {b.timeLimit}s</span>
                                            <span>⚡ Dif.{b.difficulty}</span>
                                        </div>
                                        <span className="boss-card-reward">🏆 +{b.xpReward} XP</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {available.length === 0 && (
                        <div className="card text-center" style={{ padding: 'var(--space-2xl)' }}>
                            <p className="text-lg">🔒</p>
                            <p className="text-secondary">Sigue practicando para desbloquear más bosses</p>
                        </div>
                    )}

                    {defeated.length > 0 && (
                        <section>
                            <h3 className="section-title">Derrotados ✓</h3>
                            <div className="boss-grid">
                                {defeated.map(b => (
                                    <div key={b.id} className="boss-card card boss-defeated-card">
                                        <span className="boss-card-icon">{b.icon}</span>
                                        <h3 className="boss-card-name">{b.name}</h3>
                                        <span className="badge badge-emerald">Derrotado</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        );
    }

    if (phase === 'victory') {
        return (
            <div className="page boss-result">
                <div className="container text-center">
                    <div className="animate-bounce-in">
                        <span style={{ fontSize: '5rem' }}>🏆</span>
                        <h1 className="page-title" style={{ marginTop: 'var(--space-lg)' }}>¡Victoria!</h1>
                        <p className="text-lg">{currentBoss?.defeatMessage}</p>
                        <p className="text-gold text-xl font-bold" style={{ marginTop: 'var(--space-md)' }}>+{currentBoss?.xpReward} XP</p>
                        <button className="btn btn-primary btn-lg" onClick={() => navigate('/')} style={{ marginTop: 'var(--space-xl)' }}>
                            Continuar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (phase === 'defeat') {
        return (
            <div className="page boss-result">
                <div className="container text-center">
                    <div className="animate-scale-in">
                        <span style={{ fontSize: '5rem' }}>💀</span>
                        <h1 style={{ color: 'var(--accent-rose)', marginTop: 'var(--space-lg)', fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Derrota</h1>
                        <p className="text-secondary">El tiempo se agotó. ¡Practica más e inténtalo de nuevo!</p>
                        <button className="btn btn-primary btn-lg" onClick={() => setPhase('select')} style={{ marginTop: 'var(--space-xl)' }}>
                            Reintentar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Fight phase
    const hpPct = Math.round((bossHP / maxHP) * 100);

    return (
        <div className="page boss-fight-page">
            <div className="container">
                {/* Boss header */}
                <div className="boss-fight-header">
                    <div className="boss-identity">
                        <span className="boss-fight-icon">{currentBoss?.icon}</span>
                        <div>
                            <h2 className="boss-fight-name">{currentBoss?.name}</h2>
                            <p className="text-muted text-sm">{currentBoss?.title}</p>
                        </div>
                    </div>
                    <div className="boss-timer" style={{ color: timeLeft < 10 ? 'var(--accent-rose)' : 'var(--text-secondary)' }}>
                        <Timer size={18} />
                        <span className="font-display">{timeLeft}s</span>
                    </div>
                </div>

                {/* HP bar */}
                <div className="boss-hp-section">
                    <div className="progress-bar progress-bar-lg">
                        <div className="progress-bar-fill" style={{
                            width: `${hpPct}%`,
                            background: hpPct > 50 ? 'var(--gradient-rose)' : hpPct > 25 ? 'var(--gradient-gold)' : 'var(--gradient-fire)',
                        }} />
                    </div>
                    <span className="boss-hp-text">{bossHP}/{maxHP} HP</span>
                </div>

                {/* Exercise */}
                {exercise && (
                    <div className={`exercise-card card ${feedback ? (feedback.correct ? 'exercise-correct' : 'exercise-wrong') : ''}`}>
                        <div className="exercise-question">
                            <h2>{exercise.question}</h2>
                        </div>
                        <div className="exercise-input-area">
                            <input
                                type="number"
                                step="any"
                                className="exercise-input"
                                placeholder="Respuesta..."
                                value={userAnswer}
                                onChange={e => setUserAnswer(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                                disabled={!!feedback}
                                autoFocus
                            />
                            {!feedback && (
                                <button className="btn btn-primary" onClick={handleSubmit} disabled={!userAnswer}>
                                    ¡Atacar!
                                </button>
                            )}
                        </div>
                        {feedback && (
                            <div className={`exercise-feedback animate-scale-in ${feedback.correct ? 'feedback-correct' : 'feedback-wrong'}`}>
                                <span className="feedback-message">{feedback.message}</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
