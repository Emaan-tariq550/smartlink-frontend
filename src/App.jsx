import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';

import { useAuthStore } from './store/authStore';
import { useOrganizationStore } from './store/organizationStore';

import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import LoadingScreen from './components/common/LoadingScreen';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';
import ScrollToTop from './components/common/ScrollToTop';
import CursorGlow from './components/common/CursorGlow';

// Eagerly loaded — first paint critical
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';

// Lazily loaded — code-split, fetched on demand to keep initial bundle small
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const VerifyEmailPage = lazy(() => import('./pages/auth/VerifyEmailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ProtectedLinkPage = lazy(() => import('./pages/ProtectedLinkPage'));
const LinkExpiredPage = lazy(() => import('./pages/LinkExpiredPage'));
const LinkNotFoundPage = lazy(() => import('./pages/LinkNotFoundPage'));
const Forbidden403Page = lazy(() => import('./pages/Forbidden403Page'));
const ServerError500Page = lazy(() => import('./pages/ServerError500Page'));

const DashboardHome = lazy(() => import('./pages/dashboard/DashboardHome'));
const LinksPage = lazy(() => import('./pages/dashboard/LinksPage'));
const FavouritesPage = lazy(() => import('./pages/dashboard/FavouritesPage'));
const TrashPage = lazy(() => import('./pages/dashboard/TrashPage'));
const ProfileSettingsPage = lazy(() => import('./pages/dashboard/ProfileSettingsPage'));
const DeveloperAPIPage = lazy(() => import('./pages/dashboard/DeveloperAPIPage'));
const AnalyticsOverviewPage = lazy(() => import('./pages/dashboard/AnalyticsOverviewPage'));
const LinkAnalyticsPage = lazy(() => import('./pages/dashboard/LinkAnalyticsPage'));
const OrganizePage = lazy(() => import('./pages/dashboard/OrganizePage'));
const DomainsPage = lazy(() => import('./pages/dashboard/DomainsPage'));

const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage'));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'));
const AdminLinksPage = lazy(() => import('./pages/admin/AdminLinksPage'));
const AdminSpamPage = lazy(() => import('./pages/admin/AdminSpamPage'));

function App() {
  const tryRestoreSession = useAuthStore((state) => state.tryRestoreSession);
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const fetchOrganization = useOrganizationStore((state) => state.fetchAll);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    tryRestoreSession();
  }, [tryRestoreSession]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrganization();
    }
  }, [isAuthenticated, fetchOrganization]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash || isInitializing) {
    return <LoadingScreen />;
  }

  return (
    <HelmetProvider>
      <CursorGlow />
      <ScrollToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif' },
        }}
      />
      <AnimatePresence mode="wait">
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
            </Route>

            <Route path="/protected-link/:shortCode" element={<ProtectedLinkPage />} />
            <Route path="/link-expired" element={<LinkExpiredPage />} />
            <Route path="/link-not-found" element={<LinkNotFoundPage />} />
            <Route path="/403" element={<Forbidden403Page />} />
            <Route path="/500" element={<ServerError500Page />} />

            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<DashboardHome />} />
              <Route path="/dashboard/links" element={<LinksPage />} />
              <Route path="/dashboard/analytics" element={<AnalyticsOverviewPage />} />
              <Route path="/dashboard/analytics/:id" element={<LinkAnalyticsPage />} />
              <Route path="/dashboard/organize" element={<OrganizePage />} />
              <Route path="/dashboard/favourites" element={<FavouritesPage />} />
              <Route path="/dashboard/trash" element={<TrashPage />} />
              <Route path="/dashboard/domains" element={<DomainsPage />} />
              <Route path="/dashboard/settings" element={<ProfileSettingsPage />} />
              <Route path="/dashboard/api" element={<DeveloperAPIPage />} />
            </Route>

            <Route
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route path="/admin" element={<AdminOverviewPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/links" element={<AdminLinksPage />} />
              <Route path="/admin/spam" element={<AdminSpamPage />} />
            </Route>

            <Route element={<MainLayout />}>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </AnimatePresence>
    </HelmetProvider>
  );
}

export default App;