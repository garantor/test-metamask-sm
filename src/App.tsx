import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import EncryptionScreen from './pages/EncryptionScreen';
import Dashboard from './pages/Dashboard';
import TransactionPanel from './pages/TransactionPanel';
import './App.css';

// Original WebAuthn logic is preserved but not currently used in the routing flow.
// It can be moved to a specific service or context provider in future iterations.

function App() {
  // Enforce dark mode by default to match the premium design
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/encryption" element={<EncryptionScreen />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transaction" element={<TransactionPanel />} />
      </Routes>
    </Router>
  );
}

export default App;
