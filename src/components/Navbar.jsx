import { NavLink, useLocation } from 'react-router-dom';
import { Home, User, Swords, Map, Trophy, Settings } from 'lucide-react';
import useMissionStore from '../stores/missionStore';
import './Navbar.css';

const navItems = [
    { path: '/', icon: Home, label: 'Inicio' },
    { path: '/missions', icon: Swords, label: 'Misiones' },
    { path: '/map', icon: Map, label: 'Mapa' },
    { path: '/achievements', icon: Trophy, label: 'Logros' },
    { path: '/profile', icon: User, label: 'Perfil' },
];

export default function Navbar() {
    const location = useLocation();
    const claimable = useMissionStore(s => s.getClaimableMissionsCount());

    // Hide on onboarding
    if (location.pathname === '/onboarding') return null;

    return (
        <nav className="navbar">
            {navItems.map(({ path, icon: Icon, label }) => (
                <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) => `nav-item ${isActive ? 'nav-active' : ''}`}
                >
                    <div className="nav-icon-wrap">
                        <Icon size={22} />
                        {path === '/missions' && claimable > 0 && (
                            <span className="nav-badge">{claimable}</span>
                        )}
                    </div>
                    <span className="nav-label">{label}</span>
                </NavLink>
            ))}
        </nav>
    );
}
