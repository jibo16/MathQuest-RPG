import { getLevelFromXP, getRankName, getRankColor } from '../engine/xpCalculator';
import usePlayerStore from '../stores/playerStore';
import './LevelBadge.css';

export default function LevelBadge({ size = 'md' }) {
    const totalXP = usePlayerStore(s => s.totalXP);
    const level = getLevelFromXP(totalXP);
    const rank = getRankName(level);
    const color = getRankColor(level);

    return (
        <div className={`level-badge level-badge-${size}`} style={{ '--badge-color': color }}>
            <div className="level-badge-number">{level}</div>
            <div className="level-badge-rank">{rank}</div>
        </div>
    );
}
