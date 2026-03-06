import { useNavigate } from 'react-router-dom';
import { Trophy, Target, Zap, Clock } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import './SessionSummary.css';

export default function SessionSummary() {
    const navigate = useNavigate();
    const player = usePlayerStore();
    const { sessionExercises, sessionCorrect, sessionXP, sessionStartTime } = player;

    const accuracy = sessionExercises > 0 ? Math.round((sessionCorrect / sessionExercises) * 100) : 0;
    const duration = sessionStartTime ? Math.floor((Date.now() - sessionStartTime) / 60000) : 0;

    return (
        <div className="page summary-page">
            <div className="container">
                <div className="summary-hero animate-scale-in">
                    <span className="summary-emoji">🎉</span>
                    <h1 className="summary-title">¡Buen trabajo!</h1>
                    <p className="text-secondary">Aquí va tu resumen de sesión</p>
                </div>

                <div className="summary-stats grid-2">
                    <div className="summary-stat card animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <Target size={28} className="text-cyan" />
                        <span className="stat-number">{sessionExercises}</span>
                        <span className="stat-label">Ejercicios</span>
                    </div>
                    <div className="summary-stat card animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Trophy size={28} className="text-emerald" />
                        <span className="stat-number">{accuracy}%</span>
                        <span className="stat-label">Precisión</span>
                    </div>
                    <div className="summary-stat card animate-slide-up" style={{ animationDelay: '0.3s' }}>
                        <Zap size={28} className="text-gold" />
                        <span className="stat-number">+{sessionXP}</span>
                        <span className="stat-label">XP Ganado</span>
                    </div>
                    <div className="summary-stat card animate-slide-up" style={{ animationDelay: '0.4s' }}>
                        <Clock size={28} className="text-accent" />
                        <span className="stat-number">{duration}min</span>
                        <span className="stat-label">Duración</span>
                    </div>
                </div>

                <div className="summary-actions">
                    <button className="btn btn-primary btn-lg" onClick={() => navigate('/exercise')}>
                        Seguir Practicando
                    </button>
                    <button className="btn btn-secondary" onClick={() => navigate('/')}>
                        Volver al Inicio
                    </button>
                </div>
            </div>
        </div>
    );
}
