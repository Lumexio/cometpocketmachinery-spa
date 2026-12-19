import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Taskbar from './components/Taskbar';
import Home from './pages/Home';
import Settings from './pages/Settings';
import { AppProvider } from './context/AppContext';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        <Taskbar />
      </BrowserRouter>
    </AppProvider>
  );
}
