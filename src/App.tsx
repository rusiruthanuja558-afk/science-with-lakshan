import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PublicLayout } from './components/PublicLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PhysicalClassesPage } from './pages/PhysicalClassesPage';
import { OnlineClassesPage } from './pages/OnlineClassesPage';
import { RegisterPage } from './pages/RegisterPage';
import { TutesPage } from './pages/TutesPage';
import { VideosPage } from './pages/VideosPage';
import { YoutubePage } from './pages/YoutubePage';
import { TimetablePage } from './pages/TimetablePage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ExploreSciencePage } from './pages/ExploreSciencePage';
import { LessonsPage } from './pages/LessonsPage';
import { LearningResourcesPage } from './pages/LearningResourcesPage';
import { BiologyPage } from './pages/explore/BiologyPage';
import { ChemistryPage } from './pages/explore/ChemistryPage';
import { PhysicsPage } from './pages/explore/PhysicsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Full-screen standalone Admin Console */}
              <Route path="/admin" element={<AdminDashboardPage />} />

              {/* Public & Student routes sharing Navbar + Footer */}
              <Route
                path="/"
                element={
                  <PublicLayout>
                    <HomePage />
                  </PublicLayout>
                }
              />
              <Route
                path="/about"
                element={
                  <PublicLayout>
                    <AboutPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/physical-classes"
                element={
                  <PublicLayout>
                    <PhysicalClassesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/online-classes"
                element={
                  <PublicLayout>
                    <OnlineClassesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicLayout>
                    <RegisterPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/tutes"
                element={
                  <PublicLayout>
                    <TutesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/videos"
                element={
                  <PublicLayout>
                    <VideosPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/youtube"
                element={
                  <PublicLayout>
                    <YoutubePage />
                  </PublicLayout>
                }
              />
              <Route
                path="/timetable"
                element={
                  <PublicLayout>
                    <TimetablePage />
                  </PublicLayout>
                }
              />
              <Route
                path="/announcements"
                element={
                  <PublicLayout>
                    <AnnouncementsPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/contact"
                element={
                  <PublicLayout>
                    <ContactPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/login"
                element={
                  <PublicLayout>
                    <LoginPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/student"
                element={
                  <PublicLayout>
                    <StudentDashboardPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/explore-science"
                element={
                  <PublicLayout>
                    <ExploreSciencePage />
                  </PublicLayout>
                }
              />
              <Route
                path="/lessons"
                element={
                  <PublicLayout>
                    <LessonsPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/resources"
                element={
                  <PublicLayout>
                    <LearningResourcesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/explore-science/biology"
                element={
                  <PublicLayout>
                    <BiologyPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/explore-science/chemistry"
                element={
                  <PublicLayout>
                    <ChemistryPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/explore-science/physics"
                element={
                  <PublicLayout>
                    <PhysicsPage />
                  </PublicLayout>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
