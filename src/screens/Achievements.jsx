import { useState } from 'react';
import useAchievementStore from '../stores/achievementStore';
import { achievements, achievementCategories, getAchievementsByCategory } from '../data/achievements';
import './Achievements.css';

export default function Achievements() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const unlockedIds = useAchievementStore(s => s.unlockedAchievements);

    const filtered = selectedCategory === 'all'
        ? achievements
        : getAchievementsByCategory(selectedCategory);

    const unlockedCount = unlockedIds.length;
    const totalCount = achievements.length;

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">🏆 Logros</h1>
                <p className="page-subtitle">{unlockedCount}/{totalCount} desbloqueados</p>

                <div className="progress-bar" style={{ marginBottom: 'var(--space-xl)' }}>
                    <div className="progress-bar-fill" style={{
                        width: `${(unlockedCount / totalCount) * 100}%`,
                        background: 'var(--gradient-gold)',
                    }} />
                </div>

                <div className="branch-tabs" style={{ marginBottom: 'var(--space-xl)' }}>
                    <button
                        className={`branch-tab ${selectedCategory === 'all' ? 'branch-tab-active' : ''}`}
                        style={{ '--tab-color': 'var(--accent-purple)' }}
                        onClick={() => setSelectedCategory('all')}
                    >
                        Todos
                    </button>
                    {achievementCategories.map(cat => (
                        <button
                            key={cat.id}
                            className={`branch-tab ${selectedCategory === cat.id ? 'branch-tab-active' : ''}`}
                            style={{ '--tab-color': 'var(--accent-purple)' }}
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {cat.icon} {cat.name}
                        </button>
                    ))}
                </div>

                <div className="achievements-grid">
                    {filtered.map(a => {
                        const isUnlocked = unlockedIds.includes(a.id);
                        return (
                            <div key={a.id} className={`achievement-card card ${isUnlocked ? 'achievement-unlocked' : ''}`}>
                                <span className="achievement-icon">{a.icon}</span>
                                <div className="achievement-info">
                                    <h4 className="achievement-name">{a.title}</h4>
                                    <p className="achievement-desc">{a.description}</p>
                                </div>
                                <span className={`achievement-xp ${isUnlocked ? 'text-gold' : 'text-muted'}`}>
                                    {isUnlocked ? '✓' : `+${a.xpReward}`}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
