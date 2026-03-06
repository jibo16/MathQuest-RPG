import './MissionCard.css';

export default function MissionCard({ mission, onClaim }) {
    const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));

    return (
        <div className={`mission-card ${mission.completed ? 'mission-completed' : ''} ${mission.claimed ? 'mission-claimed' : ''}`}>
            <div className="mission-icon">{mission.icon}</div>
            <div className="mission-content">
                <h4 className="mission-title">{mission.title}</h4>
                <p className="mission-desc">{mission.description}</p>
                <div className="mission-progress-row">
                    <div className="progress-bar progress-bar-sm" style={{ flex: 1 }}>
                        <div
                            className="progress-bar-fill"
                            style={{
                                width: `${pct}%`,
                                background: mission.completed ? 'var(--gradient-emerald)' : 'var(--gradient-xp)',
                            }}
                        />
                    </div>
                    <span className="mission-progress-text">{mission.progress}/{mission.target}</span>
                </div>
            </div>
            <div className="mission-reward">
                {mission.completed && !mission.claimed ? (
                    <button className="btn btn-gold btn-sm" onClick={() => onClaim?.(mission.id)}>
                        +{mission.xpReward} XP
                    </button>
                ) : mission.claimed ? (
                    <span className="badge badge-emerald">✓</span>
                ) : (
                    <span className="mission-xp-label">+{mission.xpReward} XP</span>
                )}
            </div>
        </div>
    );
}
