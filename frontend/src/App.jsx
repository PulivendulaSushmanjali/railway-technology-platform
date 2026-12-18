import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ToastProvider } from './hooks/useToast';
import DashboardLayout from './layouts/DashboardLayout';
import HomePage from './pages/HomePage';
import GlobalTechnologiesPage from './pages/GlobalTechnologiesPage';
import TechnologyDetailPage from './pages/TechnologyDetailPage';
import IndiaProgressPage from './pages/IndiaProgressPage';
import FutureInnovationsPage from './pages/FutureInnovationsPage';
import AnalyticsDashboardPage from './pages/AnalyticsDashboardPage';
import DigitalTwinPage from './pages/DigitalTwinPage';
import ComparisonPage from './pages/ComparisonPage';
import ResearchPage from './pages/ResearchPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/technologies" element={<GlobalTechnologiesPage />} />
              <Route path="/technologies/:id" element={<TechnologyDetailPage />} />
              <Route path="/india-progress" element={<IndiaProgressPage />} />
              <Route path="/future" element={<FutureInnovationsPage />} />
              <Route path="/analytics" element={<AnalyticsDashboardPage />} />
              <Route path="/digital-twin" element={<DigitalTwinPage />} />
              <Route path="/compare" element={<ComparisonPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
