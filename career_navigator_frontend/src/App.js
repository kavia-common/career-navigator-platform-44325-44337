import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import './styles/theme.css';
import './styles/layout.css';

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

import Dashboard from './pages/Dashboard';
import Assessment from './pages/Assessment';
import Roadmap from './pages/Roadmap';
import Recommendations from './pages/Recommendations';
import Progress from './pages/Progress';
import NotFound from './pages/NotFound';

import { useAppStore } from './store/appStore';

/**
 * PUBLIC_INTERFACE
 * App is the root component that composes the global layout (sidebar + header + main)
 * and defines client-side routing for the MVP sections.
 */
function App() {
  const theme = 'light'; // minimalist, single theme variant; theme variables handled in CSS
  const { hydrateFromStorage } = useAppStore();

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    hydrateFromStorage();
  }, [theme, hydrateFromStorage]);

  return (
    <Router>
      <div className="app-shell">
        <Sidebar />
        <div className="app-main">
          <Header />
          <main id="main" className="app-content" role="main">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/assessment" element={<Assessment />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/progress" element={<Progress />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
