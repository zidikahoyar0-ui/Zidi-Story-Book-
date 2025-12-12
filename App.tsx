
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoriesProvider } from './context/StoriesContext';
import HomePage from './pages/HomePage';
import StoryReaderPage from './pages/StoryReaderPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <StoriesProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/story/:storyId" element={<StoryReaderPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </StoriesProvider>
  );
}

export default App;
