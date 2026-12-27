import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Game from './pages/Game';
import Multiplayer from './pages/Multiplayer';
import MyScores from './pages/MyScores';
import Leaderboard from './pages/Leaderboard';
import Awards from './pages/Awards';
import Rules from './pages/Rules';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Auth pages don't show the main header
const AUTH_PATHS = ['/login', '/signup'];

function AppLayout() {
  const { pathname } = useLocation();
  const isAuthPage = AUTH_PATHS.includes(pathname);

  return (
    <>
      {!isAuthPage && <Header />}
      <Routes>
        {/* Public auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes */}
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/classic" element={<ProtectedRoute><Game /></ProtectedRoute>} />
        <Route path="/multiplayer" element={<ProtectedRoute><Multiplayer /></ProtectedRoute>} />
        <Route path="/my-scores" element={<ProtectedRoute><MyScores /></ProtectedRoute>} />
        <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
        <Route path="/awards" element={<ProtectedRoute><Awards /></ProtectedRoute>} />
        <Route path="/rules" element={<ProtectedRoute><Rules /></ProtectedRoute>} />
      </Routes>
      <ScrollToTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

