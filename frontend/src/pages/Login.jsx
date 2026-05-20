import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { toast } from 'react-hot-toast';
import { loginUser, googleAuth } from '../api';
import './Auth.css';

/**
 * INTERVIEW EXPLANATION: Login Component & JWT Handling
 * 1. Controlled Components: We use `useState` to manage the form state.
 * 2. API Communication: We call our Spring Boot backend REST API to authenticate.
 * 3. JWT Storage: On success, we save the JWT token to `localStorage`. This token 
 *    is then sent in the 'Authorization' header of all future requests to prove identity.
 * 4. Toast Notifications: Used to provide immediate, non-intrusive feedback to the user.
 */
function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await loginUser(form);
      if (response?.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify({ username: response.username, role: response.role }));
        toast.success('Successfully logged in!');
        navigate('/');
      } else {
        const errorMsg = response?.message || 'Invalid credentials. Please try again.';
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch {
      setError('Something went wrong. Please try again.');
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Google OAuth ── */
  const handleGoogleSuccess = async (tokenResponse) => {
    setGoogleLoading(true);
    setError(null);
    try {
      // tokenResponse.access_token → fetch user info, then send to backend
      // OR use credential flow (id_token). We use the access_token flow here
      // which calls our backend with the access token.
      const response = await googleAuth(tokenResponse.access_token);
      if (response?.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify({ username: response.username, role: response.role }));
        navigate('/');
      } else {
        setError(response?.message || 'Google sign-in failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Google sign-in failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: () => setError('Google sign-in was cancelled or failed.'),
  });

  return (
    <div className="auth-screen">
      {/* ── Left panel ── */}
      <div className="auth-left">
        <div className="auth-left-inner">
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              </svg>
            </div>
            <span>ERM Portal</span>
          </div>

          <div className="auth-left-body">
            <h2 className="auth-left-headline">Streamline your<br />enterprise workforce.</h2>
            <p className="auth-left-sub">
              Manage employees, track tasks, and automate payroll with<br />
              our next-generation management ecosystem.
            </p>
            <div className="auth-grid-overlay" aria-hidden="true">
              {Array.from({ length: 120 }).map((_, i) => (
                <div key={i} className="auth-grid-cell" />
              ))}
            </div>
          </div>

          <div className="auth-trusted">
            <div className="auth-avatars">
              <img src="https://i.pravatar.cc/32?img=1" alt="user" className="auth-avatar" />
              <img src="https://i.pravatar.cc/32?img=2" alt="user" className="auth-avatar" />
              <span className="auth-avatar auth-avatar-count">+2k</span>
            </div>
            <span>Trusted by over 2,000 enterprises worldwide</span>
          </div>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="auth-right">
        <div className="auth-form-wrap">
          <div className="auth-form-header">
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Please enter your credentials to access your portal.</p>
          </div>

          {error && <div className="auth-error" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form" id="login-form">
            <div className="auth-field">
              <label htmlFor="login-email">Email Address or Username</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  id="login-email"
                  name="username"
                  type="text"
                  placeholder="name@company.com or john_smith"
                  value={form.username}
                  onChange={handleChange}
                  required
                  className="auth-input"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-field-row">
                <label htmlFor="login-password">Password</label>
                <a href="#" className="auth-forgot" id="forgot-password-link">Forgot password?</a>
              </div>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="auth-input"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  id="toggle-password-btn"
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <label className="auth-remember" htmlFor="remember-me">
              <input
                id="remember-me"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Remember me for 30 days</span>
            </label>

            <button
              id="login-submit-btn"
              type="submit"
              className={`auth-btn-primary ${loading ? 'auth-btn-loading' : ''}`}
              disabled={loading || googleLoading}
            >
              {loading ? <span className="auth-spinner" /> : <>Login to Portal <span className="auth-arrow">→</span></>}
            </button>
          </form>

          <div className="auth-divider"><span>OR CONTINUE WITH</span></div>

          <div className="auth-social-row">
            {/* Real Google Sign-In button */}
            <button
              id="google-signin-btn"
              type="button"
              className="auth-social-btn auth-google-btn"
              onClick={() => loginWithGoogle()}
              disabled={googleLoading || loading}
            >
              {googleLoading ? (
                <span className="auth-spinner auth-spinner-dark" />
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Sign in with Google
                </>
              )}
            </button>

            <button id="sso-signin-btn" type="button" className="auth-social-btn auth-sso-btn" disabled={loading || googleLoading}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              SSO
            </button>
          </div>

          <p className="auth-switch">
            Don't have an account?{' '}
            <Link to="/register" id="signup-link" className="auth-link">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
