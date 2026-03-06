import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Target, BookOpen, Swords, Bug, BarChart3, ChevronRight } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import useMissionStore from '../stores/missionStore';
import useExerciseStore from '../stores/exerciseStore';
import useReviewStore from '../stores/reviewStore';
import useErrorStore from '../stores/errorStore';
import { getLevelFromXP, getRankName } from '../engine/xpCalculator';
import { getStreakMessage } from '../engine/streakTracker';
import { branches, getUnlockedBranches } from '../data/branches';
import XPBar from '../components/XPBar';
import StreakFlame from '../components/StreakFlame';
import AvatarDisplay from '../components/AvatarDisplay';
import MissionCard from '../components/MissionCard';
import './Home.css';

export default function Home() {
    const navigate = useNavigate();

    // Select only the specific fields we need — not the entire store
    const name = usePlayerStore(s => s.name);
    const totalXP = usePlayerStore(s => s.totalXP);
    const currentStreak = usePlayerStore(s => s.currentStreak);
    const sessionXP = usePlayerStore(s => s.sessionXP);
    const updateStreak = usePlayerStore(s => s.updateStreak);
    const startSession = usePlayerStore(s => s.startSession);
    const addXP = usePlayerStore(s => s.addXP);

    const initMissions = useMissionStore(s => s.initMissions);
    const dailyMissions = useMissionStore(s => s.dailyMissions);
    const claimMission = useMissionStore(s => s.claimMission);

    // Use stable selectors — select primitives, not function calls that return new arrays
    const exerciseHistory = useExerciseStore(s => s.history);
    const errors = useErrorStore(s => s.errors);
    const reviewItems = useReviewStore(s => s.items);

    const level = getLevelFromXP(totalXP);

    // Compute derived values with useMemo to avoid unstable references
    const todayExercises = useMemo(() => {
        const today = new Date().toISOString().slice(0, 10);
        return exerciseHistory.filter(e =>
            new Date(e.timestamp).toISOString().slice(0, 10) === today
        );
    }, [exerciseHistory]);

    const dueReviews = useMemo(() => {
        const today = new Date().toISOString().slice(0, 10);
        return reviewItems.filter(i => !i.nextReviewDate || i.nextReviewDate <= today).length;
    }, [reviewItems]);

    const uncorrectedErrors = useMemo(() => {
        return errors.filter(e => !e.corrected).length;
    }, [errors]);

    useEffect(() => {
        updateStreak();
        initMissions();
        startSession();
    }, []);

    const handleClaimMission = (missionId) => {
        const xp = claimMission(missionId);
        if (xp > 0) addXP(xp);
    };

    const unlockedBranches = getUnlockedBranches(level);
    const streakMsg = getStreakMessage(currentStreak);

    return (
        <div className="page">
            <div className="container">
                {/* Header */}
                <div className="home-header">
                    <div className="home-greeting" onClick={() => navigate('/profile')}>
                        <AvatarDisplay size="md" />
                        <div className="greeting-text">
                            <h2 className="greeting-name">¡Hola, {name}!</h2>
                            <p className="greeting-rank">{getRankName(level)} · Nivel {level}</p>
                        </div>
                    </div>
                    <StreakFlame />
                </div>

                {/* XP Bar */}
                <div className="home-xp-section">
                    <XPBar />
                </div>

                {/* Streak message */}
                <div className="home-streak-msg card-glass">
                    <span>{streakMsg}</span>
                </div>

                {/* Quick Actions */}
                <section className="home-section">
                    <h3 className="section-title">Acciones Rápidas</h3>
                    <div className="quick-actions">
                        <button className="quick-action-btn action-exercise" onClick={() => navigate('/exercise')}>
                            <Target size={28} />
                            <span>Practicar</span>
                        </button>
                        <button className="quick-action-btn action-boss" onClick={() => navigate('/boss')}>
                            <Swords size={28} />
                            <span>Boss</span>
                        </button>
                        <button className="quick-action-btn action-review" onClick={() => navigate('/exercise?mode=review')}>
                            <BookOpen size={28} />
                            <span>Repasar {dueReviews > 0 && `(${dueReviews})`}</span>
                        </button>
                        <button className="quick-action-btn action-errors" onClick={() => navigate('/errors')}>
                            <Bug size={28} />
                            <span>Errores {uncorrectedErrors > 0 && `(${uncorrectedErrors})`}</span>
                        </button>
                    </div>
                </section>

                {/* Today's stats */}
                <section className="home-section">
                    <h3 className="section-title">Hoy</h3>
                    <div className="grid-3">
                        <div className="stat-card">
                            <span className="stat-number">{todayExercises.length}</span>
                            <span className="stat-label">Ejercicios</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">{todayExercises.filter(e => e.isCorrect).length}</span>
                            <span className="stat-label">Correctos</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">{sessionXP}</span>
                            <span className="stat-label">XP Ganado</span>
                        </div>
                    </div>
                </section>

                {/* Daily Missions Preview */}
                <section className="home-section">
                    <div className="flex-between">
                        <h3 className="section-title">Misiones Diarias</h3>
                        <button className="btn btn-sm" style={{ color: 'var(--accent-purple-light)' }} onClick={() => navigate('/missions')}>
                            Ver todo <ChevronRight size={16} />
                        </button>
                    </div>
                    <div className="flex flex-col gap-sm">
                        {dailyMissions.slice(0, 2).map(m => (
                            <MissionCard key={m.id} mission={m} onClaim={handleClaimMission} />
                        ))}
                    </div>
                </section>

                {/* Branch shortcuts */}
                <section className="home-section">
                    <div className="flex-between">
                        <h3 className="section-title">Ramas</h3>
                        <button className="btn btn-sm" style={{ color: 'var(--accent-purple-light)' }} onClick={() => navigate('/map')}>
                            Mapa <ChevronRight size={16} />
                        </button>
                    </div>
                    <div className="branch-chips">
                        {unlockedBranches.map(b => (
                            <button
                                key={b.id}
                                className="branch-chip"
                                style={{ '--branch-color': b.color }}
                                onClick={() => navigate(`/exercise?branch=${b.id}`)}
                            >
                                <span>{b.icon}</span>
                                <span>{b.name}</span>
                            </button>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
