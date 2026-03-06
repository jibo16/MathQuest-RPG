import usePlayerStore from '../stores/playerStore';
import { getStreakEmoji } from '../engine/streakTracker';
import './StreakFlame.css';

export default function StreakFlame({ size = 'md' }) {
    const streak = usePlayerStore(s => s.currentStreak);
    const emoji = getStreakEmoji(streak);

    return (
        <div className={`streak-flame streak-flame-${size} ${streak > 0 ? 'streak-active' : ''}`}>
            <span className="streak-emoji">{emoji}</span>
            <span className="streak-count">{streak}</span>
            <span className="streak-label">días</span>
        </div>
    );
}
