import { useNavigate } from 'react-router-dom';
import usePlayerStore from '../stores/playerStore';
import useExerciseStore from '../stores/exerciseStore';
import { getLevelFromXP } from '../engine/xpCalculator';
import { branches, getUnlockedBranches, getLockedBranches } from '../data/branches';
import { getAccuracyForBranch, getTotalExercisesForBranch } from '../engine/difficultyAdapter';
import { Lock } from 'lucide-react';
import './BranchMap.css';

export default function BranchMap() {
    const navigate = useNavigate();
    const player = usePlayerStore();
    const history = useExerciseStore(s => s.history);
    const level = getLevelFromXP(player.totalXP);
    const unlocked = getUnlockedBranches(level);
    const locked = getLockedBranches(level);

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">🗺️ Mapa de Ramas</h1>
                <p className="page-subtitle">Explora las ramas de la matemática · {unlocked.length}/{branches.length} desbloqueadas</p>

                <div className="map-grid">
                    {unlocked.map(b => {
                        const accuracy = getAccuracyForBranch(history, b.id);
                        const total = getTotalExercisesForBranch(history, b.id);
                        const difficulty = player.getBranchDifficulty(b.id);

                        return (
                            <div
                                key={b.id}
                                className="map-card card"
                                style={{ '--branch-color': b.color, '--branch-gradient': b.gradient }}
                                onClick={() => navigate(`/exercise?branch=${b.id}`)}
                            >
                                <div className="map-card-header">
                                    <span className="map-card-icon">{b.icon}</span>
                                    <span className="badge" style={{ background: `color-mix(in srgb, ${b.color} 20%, transparent)`, color: b.color }}>
                                        Nv.{difficulty}
                                    </span>
                                </div>
                                <h3 className="map-card-name">{b.name}</h3>
                                <p className="map-card-desc">{b.description}</p>
                                <div className="map-card-stats">
                                    <span>🎯 {accuracy}%</span>
                                    <span>📝 {total} ejercicios</span>
                                </div>
                                <div className="progress-bar progress-bar-sm">
                                    <div className="progress-bar-fill" style={{
                                        width: `${Math.min(100, (total / 50) * 100)}%`,
                                        background: b.gradient,
                                    }} />
                                </div>
                            </div>
                        );
                    })}

                    {locked.map(b => (
                        <div key={b.id} className="map-card card map-card-locked">
                            <div className="map-card-header">
                                <span className="map-card-icon" style={{ filter: 'grayscale(1)', opacity: 0.5 }}>{b.icon}</span>
                                <Lock size={16} className="text-muted" />
                            </div>
                            <h3 className="map-card-name" style={{ color: 'var(--text-muted)' }}>{b.name}</h3>
                            <p className="map-card-desc">Desbloquea en nivel {b.unlockLevel}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
