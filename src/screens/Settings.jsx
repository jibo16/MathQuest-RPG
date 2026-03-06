import { useNavigate } from 'react-router-dom';
import usePlayerStore from '../stores/playerStore';
import './Settings.css';

export default function Settings() {
    const navigate = useNavigate();
    const player = usePlayerStore();

    const handleReset = () => {
        if (window.confirm('¿Estás seguro? Se borrarán TODOS tus datos de juego. Esta acción no se puede deshacer.')) {
            localStorage.clear();
            player.resetAll();
            navigate('/onboarding');
        }
    };

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">⚙️ Ajustes</h1>

                <div className="settings-group">
                    <h3 className="section-title">Navegación</h3>
                    <div className="settings-links">
                        <button className="settings-link card" onClick={() => navigate('/shop')}>🛒 Tienda</button>
                        <button className="settings-link card" onClick={() => navigate('/stats')}>📊 Estadísticas</button>
                        <button className="settings-link card" onClick={() => navigate('/skilltree')}>🌳 Árbol de Habilidades</button>
                        <button className="settings-link card" onClick={() => navigate('/errors')}>🐛 Bestiario de Errores</button>
                    </div>
                </div>

                <div className="settings-group">
                    <h3 className="section-title">Información</h3>
                    <div className="card" style={{ padding: 'var(--space-lg)' }}>
                        <p><strong>MathQuest RPG</strong> v1.0.0</p>
                        <p className="text-secondary text-sm" style={{ marginTop: 'var(--space-sm)' }}>
                            Aplicación gamificada para estudiar matemáticas con mecánicas RPG.
                            Todos los datos se guardan localmente en tu navegador.
                        </p>
                    </div>
                </div>

                <div className="settings-group">
                    <h3 className="section-title" style={{ color: 'var(--accent-rose)' }}>Zona de Peligro</h3>
                    <button className="btn btn-danger" onClick={handleReset}>
                        🗑️ Borrar todos los datos
                    </button>
                </div>
            </div>
        </div>
    );
}
