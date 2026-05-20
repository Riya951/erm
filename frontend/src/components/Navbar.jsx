import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path ? 'active' : '';
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">ERM Portal</Link>
        {isLoggedIn ? (
          <div className="nav-links">
            <Link to="/" className={isActive('/')}>Dashboard</Link>
            <Link to="#" className={isActive('/employees')}>Employees</Link>
            <Link to="#" className={isActive('/tasks')}>Tasks</Link>
            <Link to="#" className={isActive('/payroll')}>Payroll</Link>
            <Link to="#" className={isActive('/reports')}>Reports</Link>
          </div>
        ) : null}
      </div>
      <div className="nav-right">
        {isLoggedIn ? (
          <>
            <div className="search-bar">
              <Search size={16} />
              <input type="text" placeholder="Search..." />
            </div>
            <button className="icon-btn">
              <Bell size={20} />
            </button>
            <div className="avatar" onClick={handleLogout} style={{cursor: 'pointer'}} title="Logout">U</div>
          </>
        ) : (
          <div className="auth-nav-buttons" style={{ display: 'flex', gap: '12px' }}>
            <Link to="/login" className="btn-light" style={{ padding: '8px 16px', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" className="btn-dark" style={{ padding: '8px 16px', textDecoration: 'none' }}>Sign Up</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
