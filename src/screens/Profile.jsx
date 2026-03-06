import { useNavigate } from 'react-router-dom';
import usePlayerStore from '../stores/playerStore';
import useExerciseStore from '../stores/exerciseStore';
import useBossStore from '../stores/bossStore';
import useAchievementStore from '../stores/achievementStore';
import { getLevelFromXP, getRankName, getRankColor } from '../engine/xpCalculator';
import AvatarDisplay from '../components/AvatarDisplay';
import XPBar from '../components/XPBar';
import LevelBadge from '../components/LevelBadge';
import StreakFlame from '../components/StreakFlame';
import './Profile.css';

export default function Profile() {
    const player = usePlayerStore();
    const level = getLevelFromXP(player.totalXP);
    const rank = getRankName(level);
    const color = getRankColor(level);
    const achievementCount = useAchievementStore(s => s.getUnlockedCount());
    const bossCount = useBossStore(s => s.getDefeatedCount());
    const navigate = useNavigate();

    return (
        <div className="page">
            <div className="container">
                <div className="profile-hero" style={{ '--rank-color': color }}>
                    <AvatarDisplay size="xl" />
                    <h1 className="profile-name">{player.name}</h1>
                    {player.title && <span className="profile-title">{player.title}</span>}
                    <LevelBadge size="md" />
                    <div className="profile-xp">
                        <XPBar />
                    </div>
                </div>

                <div className="profile-stats grid-2">
                    <div className="profile-stat-card card">
                        <span className="stat-icon">⚡</span>
                        <span className="stat-number">{player.totalXP.toLocaleString()}</span>
                        <span className="stat-label">XP Total</span>
                    </div>
                    <div className="profile-stat-card card">
                        <span className="stat-icon">📝</span>
                        <span className="stat-number">{player.totalExercises}</span>
                        <span className="stat-label">Ejercicios</span>
                    </div>
                    <div className="profile-stat-card card">
                        <span className="stat-icon">🎯</span>
                        <span className="stat-number">{player.accuracy}%</span>
                        <span className="stat-label">Precisión</span>
                    </div>
                    <div className="profile-stat-card card">
                        <StreakFlame size="md" />
                        <span className="stat-label">Racha Actual</span>
                    </div>
                    <div className="profile-stat-card card">
                        <span className="stat-icon">🏆</span>
                        <span className="stat-number">{achievementCount}</span>
                        <span className="stat-label">Logros</span>
                    </div>
                    <div className="profile-stat-card card">
                        <span className="stat-icon">🐉</span>
                        <span className="stat-number">{bossCount}</span>
                        <span className="stat-label">Bosses</span>
                    </div>
                    <div className="profile-stat-card card">
                        <span className="stat-icon">🔥</span>
                        <span className="stat-number">{player.longestStreak}</span>
                        <span className="stat-label">Mejor Racha</span>
                    </div>
                    <div className="profile-stat-card card">
                        <span className="stat-icon">💰</span>
                        <span className="stat-number">{player.coins}</span>
                        <span className="stat-label">Monedas</span>
                    </div>
                </div>

                <div className="profile-actions">
                    <button className="btn btn-secondary" onClick={() => navigate('/stats')}>📊 Estadísticas</button>
                    <button className="btn btn-secondary" onClick={() => navigate('/settings')}>⚙️ Ajustes</button>
                </div>
            </div>
        </div>
    );
}
