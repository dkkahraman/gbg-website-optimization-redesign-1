import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './pages/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLeads from './pages/admin/AdminLeads';
import AdminLiveDaten from './pages/admin/AdminLiveDaten';
import AdminTicker from './pages/admin/AdminTicker';
import AdminUrteile from './pages/admin/AdminUrteile';
import AdminBlog from './pages/admin/AdminBlog';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/*" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="leads" element={<AdminLeads />} />
        <Route path="live-daten" element={<AdminLiveDaten />} />
        <Route path="ticker" element={<AdminTicker />} />
        <Route path="urteile" element={<AdminUrteile />} />
        <Route path="blog" element={<AdminBlog />} />
      </Route>
      <Route path="/*" element={<MainLayout />} />
      </Routes>
    </>
  );
}
