import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Properties from './pages/Properties';
import Branches from './pages/Branches';
import Staff from './pages/Staff';
import Owners from './pages/Owners';
import Clients from './pages/Clients';
import Viewings from './pages/Viewings';
import Leases from './pages/Leases';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/owners" element={<Owners />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/viewings" element={<Viewings />} />
            <Route path="/leases" element={<Leases />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
