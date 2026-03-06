import useErrorStore from '../stores/errorStore';
import { getBranchById } from '../data/branches';
import './ErrorBestiary.css';

export default function ErrorBestiary() {
    const errors = useErrorStore(s => s.errors);
    const markCorrected = useErrorStore(s => s.markCorrected);
    const uncorrected = errors.filter(e => !e.corrected);
    const corrected = errors.filter(e => e.corrected);

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">🐛 Bestiario de Errores</h1>
                <p className="page-subtitle">
                    {errors.length} errores registrados · {corrected.length} corregidos
                </p>

                {uncorrected.length > 0 && (
                    <section style={{ marginBottom: 'var(--space-2xl)' }}>
                        <h3 className="section-title">Sin Corregir</h3>
                        <div className="error-list">
                            {uncorrected.map(err => {
                                const branch = getBranchById(err.branch);
                                return (
                                    <div key={err.id} className="error-card card" style={{ '--err-color': branch?.color }}>
                                        <div className="error-header">
                                            <span>{branch?.icon} {branch?.name}</span>
                                            <span className="text-muted text-sm">{new Date(err.timestamp).toLocaleDateString('es')}</span>
                                        </div>
                                        <div className="error-question">{err.question}</div>
                                        <div className="error-answers">
                                            <span className="error-wrong">Tu respuesta: {err.userAnswer}</span>
                                            <span className="error-correct">Correcta: {err.correctAnswer}</span>
                                        </div>
                                        <button className="btn btn-sm btn-secondary" onClick={() => markCorrected(err.id)}>
                                            ✓ Marcar como corregido
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {uncorrected.length === 0 && (
                    <div className="card text-center" style={{ padding: 'var(--space-2xl)', marginBottom: 'var(--space-2xl)' }}>
                        <span style={{ fontSize: '3rem' }}>✨</span>
                        <p className="text-secondary" style={{ marginTop: 'var(--space-md)' }}>¡No tienes errores pendientes!</p>
                    </div>
                )}

                {corrected.length > 0 && (
                    <section>
                        <h3 className="section-title">Corregidos ✓</h3>
                        <div className="error-list">
                            {corrected.slice(-10).reverse().map(err => {
                                const branch = getBranchById(err.branch);
                                return (
                                    <div key={err.id} className="error-card card error-corrected">
                                        <div className="error-header">
                                            <span>{branch?.icon} {branch?.name}</span>
                                            <span className="badge badge-emerald">Corregido</span>
                                        </div>
                                        <div className="error-question">{err.question}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
