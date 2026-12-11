import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ToastProvider } from './context/ToastContext';
import { SmartHomeProvider } from './context/SmartHomeContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <SmartHomeProvider>
          <HashRouter>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/rooms/:id" element={<RoomDetailPage />} />
                <Route path="/technology" element={<TechnologyPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </HashRouter>
        </SmartHomeProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
