import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import LandingPage from '../pages/public/LandingPage';
import Dashboard from '../pages/public/Dashboard';
import Leaders from '../pages/public/Leaders';
import LeaderProfile from '../pages/public/LeaderProfile';
import Archive from '../pages/public/Archive';
import Timeline from '../pages/public/Timeline';
import Events from '../pages/public/Events';
import Projects from '../pages/public/Projects';
import About from '../pages/public/About';
import MediaGallery from '../pages/public/MediaGallery';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leaders" element={<Leaders />} />
        <Route path="/leader/:id" element={<LeaderProfile />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/events" element={<Events />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/media" element={<MediaGallery />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="leaders" element={<div>Manage Leaders Coming Soon</div>} />
        <Route path="events" element={<div>Manage Events Coming Soon</div>} />
        <Route path="documents" element={<div>Manage Documents Coming Soon</div>} />
        <Route path="media" element={<div>Manage Media Coming Soon</div>} />
        <Route path="projects" element={<div>Manage Projects Coming Soon</div>} />
        <Route path="settings" element={<div>Settings Coming Soon</div>} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
