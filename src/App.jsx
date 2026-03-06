import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import usePlayerStore from './stores/playerStore';
import Navbar from './components/Navbar';
import AchievementPopup from './components/AchievementPopup';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Profile from './screens/Profile';
import Exercise from './screens/Exercise';
import Missions from './screens/Missions';
import BranchMap from './screens/BranchMap';
import SkillTree from './screens/SkillTree';
import BossFight from './screens/BossFight';
import ErrorBestiary from './screens/ErrorBestiary';
import Achievements from './screens/Achievements';
import SessionSummary from './screens/SessionSummary';
import Stats from './screens/Stats';
import Shop from './screens/Shop';
import Settings from './screens/Settings';

function ProtectedRoute({ children }) {
  const isOnboarded = usePlayerStore(s => s.isOnboarded);
  if (!isOnboarded) return <Navigate to="/onboarding" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AchievementPopup />
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/exercise" element={<ProtectedRoute><Exercise /></ProtectedRoute>} />
        <Route path="/missions" element={<ProtectedRoute><Missions /></ProtectedRoute>} />
        <Route path="/map" element={<ProtectedRoute><BranchMap /></ProtectedRoute>} />
        <Route path="/skilltree" element={<ProtectedRoute><SkillTree /></ProtectedRoute>} />
        <Route path="/boss" element={<ProtectedRoute><BossFight /></ProtectedRoute>} />
        <Route path="/errors" element={<ProtectedRoute><ErrorBestiary /></ProtectedRoute>} />
        <Route path="/achievements" element={<ProtectedRoute><Achievements /></ProtectedRoute>} />
        <Route path="/summary" element={<ProtectedRoute><SessionSummary /></ProtectedRoute>} />
        <Route path="/stats" element={<ProtectedRoute><Stats /></ProtectedRoute>} />
        <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      </Routes>
      <Navbar />
    </BrowserRouter>
  );
}
