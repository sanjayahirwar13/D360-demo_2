import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

// Placeholder pages
import Dashboard from './pages/Dashboard';
import Scrapers from './pages/Scrapers';
import Dataflow from './pages/Dataflow';
import Sources from './pages/Sources';
import Jobs from './pages/Jobs';
import Incidents from './pages/Incidents';
import Servers from './pages/Servers';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="scrapers/*" element={<Scrapers />} />
          <Route path="dataflow/*" element={<Dataflow />} />
          <Route path="sources/*" element={<Sources />} />
          <Route path="jobs/*" element={<Jobs />} />
          <Route path="incidents/*" element={<Incidents />} />
          <Route path="servers/*" element={<Servers />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
