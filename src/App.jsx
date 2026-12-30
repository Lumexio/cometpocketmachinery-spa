import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom';
import TopBar from './components/TopBar';
import Home from './pages/Home';
import Legal from './pages/Legal';
import { AppProvider } from './context/AppContext';

// A malformed fragment (/#%) is treated as no section rather than crashing the page.
function sectionId(hash) {
  try { return decodeURIComponent(hash.slice(1)); } catch { return ''; }
}

// Links to a section (/#products) scroll to it once the page has rendered; other links start a page at its top.
// Back and Forward (POP) keep the position the browser restores.
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  // key changes on every navigation, so clicking Products again scrolls back to it.
  useEffect(() => {
    if (hash) document.getElementById(sectionId(hash))?.scrollIntoView();
    else if (navigation !== 'POP') window.scrollTo(0, 0);
  }, [pathname, hash, key, navigation]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <TopBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Legal page="privacy" />} />
          <Route path="/terms" element={<Legal page="terms" />} />
          {/* Old links to the settings page land on the home page; language is in the top bar now. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
