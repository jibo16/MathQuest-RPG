import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import usePlayerStore from '../stores/playerStore';
import useExerciseStore from '../stores/exerciseStore';
import { branches } from '../data/branches';
import './Stats.css';

export default function Stats() {
    const player = usePlayerStore();
    const exerciseStore = useExerciseStore();
    const dailyData = exerciseStore.getExercisesPerDay(7);
    const accuracyByBranch = exerciseStore.getAccuracyByBranch();

    const branchData = branches
        .filter(b => accuracyByBranch[b.id] !== undefined)
        .map(b => ({
            name: b.name,
            accuracy: accuracyByBranch[b.id] || 0,
            color: b.color,
            total: exerciseStore.history.filter(e => e.branch === b.id).length,
        }));

    const pieData = branchData.map(b => ({ name: b.name, value: b.total, color: b.color }));

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">📊 Estadísticas</h1>

                {/* Overview */}
                <div className="grid-4" style={{ marginBottom: 'var(--space-2xl)' }}>
                    <div className="stat-card"><span className="stat-number">{player.totalExercises}</span><span className="stat-label">Total</span></div>
                    <div className="stat-card"><span className="stat-number">{player.accuracy}%</span><span className="stat-label">Precisión</span></div>
                    <div className="stat-card"><span className="stat-number">{player.totalDaysActive}</span><span className="stat-label">Días</span></div>
                    <div className="stat-card"><span className="stat-number">{player.bestCorrectStreak}</span><span className="stat-label">Mejor Racha</span></div>
                </div>

                {/* Daily chart */}
                <section className="stats-section">
                    <h3 className="section-title">Últimos 7 Días</h3>
                    <div className="chart-container card">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={dailyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="label" stroke="#5e5e80" fontSize={12} />
                                <YAxis stroke="#5e5e80" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ background: '#1a1a3e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e8e8f0' }}
                                />
                                <Bar dataKey="total" name="Total" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="correct" name="Correctos" fill="#34d399" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                {/* Branch accuracy */}
                <section className="stats-section">
                    <h3 className="section-title">Precisión por Rama</h3>
                    <div className="branch-accuracy-list">
                        {branchData.map(b => (
                            <div key={b.name} className="branch-accuracy-item card">
                                <span style={{ flex: 1, fontWeight: 600 }}>{b.name}</span>
                                <div className="progress-bar progress-bar-sm" style={{ flex: 2 }}>
                                    <div className="progress-bar-fill" style={{ width: `${b.accuracy}%`, background: b.color }} />
                                </div>
                                <span className="text-sm" style={{ color: b.color, fontWeight: 700, minWidth: 40, textAlign: 'right' }}>{b.accuracy}%</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Distribution pie chart */}
                {pieData.length > 0 && (
                    <section className="stats-section">
                        <h3 className="section-title">Distribución de Ejercicios</h3>
                        <div className="chart-container card">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ background: '#1a1a3e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e8e8f0' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
