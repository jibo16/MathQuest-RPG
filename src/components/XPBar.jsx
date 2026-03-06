import { getLevelProgress, getXPForCurrentLevel, getXPNeededForNextLevel, getLevelFromXP } from '../engine/xpCalculator';
import usePlayerStore from '../stores/playerStore';
import './XPBar.css';

export default function XPBar({ compact = false }) {
    const totalXP = usePlayerStore(s => s.totalXP);
    const level = getLevelFromXP(totalXP);
    const progress = getLevelProgress(totalXP);
    const xpInLevel = getXPForCurrentLevel(totalXP);
    const xpNeeded = getXPNeededForNextLevel(totalXP);
    const pct = Math.round(progress * 100);

    if (compact) {
        return (
            <div className="xp-bar-compact">
                <span className="xp-bar-level-mini">Nv.{level}</span>
                <div className="progress-bar progress-bar-sm" style={{ flex: 1 }}>
                    <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="xp-bar-pct">{pct}%</span>
            </div>
        );
    }

    return (
        <div className="xp-bar-container">
            <div className="xp-bar-header">
                <span className="xp-bar-label">Nivel {level}</span>
                <span className="xp-bar-numbers">{xpInLevel} / {xpNeeded} XP</span>
            </div>
            <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}
