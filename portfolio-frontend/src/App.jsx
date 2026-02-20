// import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import { AuthProvider } from './context/AuthContext';
import './index.css';

// Pages
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SkillsPage from './pages/SkillsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';

// Dashboard Pages
import DashboardLayout from './pages/dashboard/DashboardLayout';
import DashboardOverviewPage from './pages/dashboard/DashboardOverviewPage';
import ProjectsListPage from './pages/dashboard/ProjectsListPage';
import ProjectFormPage from './pages/dashboard/ProjectFormPage';
import SkillsListPage from './pages/dashboard/SkillsListPage';
import SkillFormPage from './pages/dashboard/SkillFormPage';
import ProfileEditPage from './pages/dashboard/ProfileEditPage';
import AdminSettingsPage from './pages/dashboard/AdminSettingsPage';

// Auth Components
import ProtectedRoute from './components/auth/ProtectedRoute';

export function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <Router>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              
              {/* Protected Dashboard Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<DashboardOverviewPage />} />
                  <Route path="projects" element={<ProjectsListPage />} />
                  <Route path="projects/new" element={<ProjectFormPage />} />
                  <Route path="projects/edit/:id" element={<ProjectFormPage />} />
                  <Route path="skills" element={<SkillsListPage />} />
                  <Route path="skills/new" element={<SkillFormPage />} />
                  <Route path="skills/edit/:id" element={<SkillFormPage />} />
                  <Route path="profile" element={<ProfileEditPage />} />
                  <Route path="settings" element={<AdminSettingsPage />} />
                </Route>
              </Route>
              
              {/* Not Found Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </Router>
      </PortfolioProvider>
    </AuthProvider>
  );
}

export default App;
