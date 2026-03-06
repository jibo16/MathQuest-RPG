import { useEffect, useState } from 'react';
import useAchievementStore from '../stores/achievementStore';
import { achievements } from '../data/achievements';
import './AchievementPopup.css';

export default function AchievementPopup() {
    const recentUnlock = useAchievementStore(s => s.recentUnlock);
    const clearRecent = useAchievementStore(s => s.clearRecentUnlock);
    const [visible, setVisible] = useState(false);
    const [achievement, setAchievement] = useState(null);

    useEffect(() => {
        if (recentUnlock) {
            const found = achievements.find(a => a.id === recentUnlock);
            if (found) {
                setAchievement(found);
                setVisible(true);
                const timer = setTimeout(() => {
                    setVisible(false);
                    setTimeout(() => clearRecent(), 400);
                }, 3500);
                return () => clearTimeout(timer);
            }
        }
    }, [recentUnlock, clearRecent]);

    if (!achievement) return null;

    return (
        <div className={`achievement-popup ${visible ? 'achievement-popup-show' : 'achievement-popup-hide'}`}>
            <div className="achievement-popup-icon">{achievement.icon}</div>
            <div className="achievement-popup-content">
                <span className="achievement-popup-label">¡Logro Desbloqueado!</span>
                <span className="achievement-popup-title">{achievement.title}</span>
                <span className="achievement-popup-desc">{achievement.description}</span>
            </div>
            <span className="achievement-popup-xp">+{achievement.xpReward} XP</span>
        </div>
    );
}
