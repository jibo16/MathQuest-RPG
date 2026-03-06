import usePlayerStore from '../stores/playerStore';
import useMissionStore from '../stores/missionStore';
import MissionCard from '../components/MissionCard';
import './Missions.css';

export default function Missions() {
    const player = usePlayerStore();
    const { dailyMissions, weeklyMissions, completedMissionsTotal } = useMissionStore();
    const claimMission = useMissionStore(s => s.claimMission);

    const handleClaim = (missionId) => {
        const xp = claimMission(missionId);
        if (xp > 0) player.addXP(xp);
    };

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">⚔️ Misiones</h1>
                <p className="page-subtitle">Completa misiones para ganar XP extra · {completedMissionsTotal} completadas en total</p>

                <section className="missions-section">
                    <h3 className="section-title">📅 Misiones Diarias</h3>
                    <div className="missions-list">
                        {dailyMissions.map(m => (
                            <MissionCard key={m.id} mission={m} onClaim={handleClaim} />
                        ))}
                    </div>
                </section>

                <section className="missions-section">
                    <h3 className="section-title">📆 Misiones Semanales</h3>
                    <div className="missions-list">
                        {weeklyMissions.map(m => (
                            <MissionCard key={m.id} mission={m} onClaim={handleClaim} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
