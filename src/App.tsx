import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import MenuPage from './pages/MenuPage';
import AdminDashboard from './pages/AdminDashboard';
import KitchenDashboard from './pages/KitchenDashboard';
import Loader from './components/Loader';
import Layout from './components/Layout';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1.8s max loading screen as specified
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes with Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<MenuPage scanMode={false} />} />
        </Route>

        {/* Restricted Routes - No Layout */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/menu/scan" element={<MenuPage scanMode={true} />} />
        <Route path="/cuisine" element={<KitchenDashboard />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
