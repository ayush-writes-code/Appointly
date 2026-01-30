import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/ui/Navbar';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import QueueStatus from './pages/QueueStatus';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/queue" element={<QueueStatus />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<div style={{ padding: '100px 24px', textAlign: 'center', minHeight: '100vh', background: '#0a0a1a', color: 'white' }}><h1>Login</h1><p>Coming soon...</p></div>} />
      </Routes>
    </Router>
  );
}

export default App;
