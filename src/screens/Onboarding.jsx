import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import usePlayerStore, { AVATARS } from '../stores/playerStore';
import './Onboarding.css';

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const [name, setName] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState('🧙');
    const setProfile = usePlayerStore(s => s.setProfile);
    const navigate = useNavigate();

    const handleFinish = () => {
        if (!name.trim()) return;
        setProfile(name.trim(), selectedAvatar);
        navigate('/');
    };

    return (
        <div className="onboarding">
            {/* Floating particles */}
            <div className="particles">
                {Array.from({ length: 15 }).map((_, i) => (
                    <div key={i} className="particle" style={{
                        '--delay': `${i * 0.4}s`,
                        '--x': `${Math.random() * 100}%`,
                        '--size': `${4 + Math.random() * 8}px`,
                        '--duration': `${6 + Math.random() * 8}s`,
                    }} />
                ))}
            </div>

            {step === 0 && (
                <div className="onboarding-step animate-scale-in">
                    <div className="onboarding-logo">🔮</div>
                    <h1 className="onboarding-title">MathQuest RPG</h1>
                    <p className="onboarding-subtitle">
                        Domina las matemáticas como un verdadero héroe
                    </p>
                    <div className="onboarding-features">
                        <div className="feature-item">⚔️ Batallas contra bosses matemáticos</div>
                        <div className="feature-item">🌳 Árbol de habilidades por rama</div>
                        <div className="feature-item">🔥 Rachas y misiones diarias</div>
                        <div className="feature-item">🏆 Logros y recompensas</div>
                    </div>
                    <button className="btn btn-primary btn-lg" onClick={() => setStep(1)}>
                        Comenzar Aventura
                    </button>
                </div>
            )}

            {step === 1 && (
                <div className="onboarding-step animate-scale-in">
                    <h2 className="onboarding-step-title">¿Cómo te llamas, héroe?</h2>
                    <input
                        type="text"
                        className="onboarding-input"
                        placeholder="Tu nombre..."
                        value={name}
                        onChange={e => setName(e.target.value)}
                        maxLength={20}
                        autoFocus
                        onKeyDown={e => e.key === 'Enter' && name.trim() && setStep(2)}
                    />
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => name.trim() && setStep(2)}
                        disabled={!name.trim()}
                    >
                        Siguiente
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className="onboarding-step animate-scale-in">
                    <h2 className="onboarding-step-title">Elige tu avatar</h2>
                    <div className="avatar-grid">
                        {AVATARS.map(av => (
                            <button
                                key={av}
                                className={`avatar-option ${selectedAvatar === av ? 'avatar-selected' : ''}`}
                                onClick={() => setSelectedAvatar(av)}
                            >
                                {av}
                            </button>
                        ))}
                    </div>
                    <div className="onboarding-preview">
                        <span className="preview-avatar">{selectedAvatar}</span>
                        <span className="preview-name">{name}</span>
                    </div>
                    <button className="btn btn-primary btn-lg" onClick={handleFinish}>
                        ¡Comenzar!
                    </button>
                </div>
            )}

            {/* Step indicators */}
            <div className="step-indicators">
                {[0, 1, 2].map(i => (
                    <div key={i} className={`step-dot ${step === i ? 'step-dot-active' : step > i ? 'step-dot-done' : ''}`} />
                ))}
            </div>
        </div>
    );
}
