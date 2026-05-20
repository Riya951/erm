import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';

const AUTH_ROUTES = ['/login', '/register'];

/**
 * INTERVIEW EXPLANATION: React Router & Protected Routes
 * App.jsx acts as the central router for our frontend.
 * 
 * 1. Conditional Rendering: We check `localStorage` for a JWT token to determine
 *    if the user is logged in (`isLoggedIn`).
 * 2. Role-Based Routing: If logged in, we check `user.role`. If 'ADMIN', we show 
 *    AdminDashboard; otherwise, EmployeeDashboard. This prevents standard users 
 *    from accessing Admin UI.
 * 3. Layouts: The Navbar and Footer are hidden on Auth pages (/login, /register)
 *    for a cleaner UI.
 */
function App() {
  const location = useLocation();
  const isAuthPage = AUTH_ROUTES.includes(location.pathname);
  
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isLoggedIn = !!token;

  return (
    <div className={isAuthPage ? '' : 'app-container'}>
      <Toaster position="top-right" />
      {!isAuthPage && user.role !== 'USER' && <Navbar />}
      <main className={isAuthPage || user.role === 'USER' ? '' : 'app-main'}>
        <Routes>
          <Route path="/" element={
            !isLoggedIn ? <Home /> : 
            user.role === 'ADMIN' ? <AdminDashboard /> : 
            <EmployeeDashboard />
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;
