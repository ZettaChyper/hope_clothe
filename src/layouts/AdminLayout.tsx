import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';

export default function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
      if (location.pathname === '/admin' || location.pathname === '/admin/') {
        navigate('/admin/products', { replace: true });
      }
    }
  }, [token, location.pathname, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.success) {
        setToken(data.token);
        localStorage.setItem('adminToken', data.token);
        setIsAuthenticated(true);
        navigate('/admin/products');
      } else {
        setLoginError(data.message || 'Login failed');
      }
    } catch (err) {
      setLoginError('An error occurred during login');
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    navigate('/admin');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 transition-colors duration-300">
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 p-8 rounded-sm border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <h2 className="text-2xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-8 text-center">
            Admin Login
          </h2>
          {loginError && (
            <div className="bg-red-100 dark:bg-red-900/50 border border-red-300 dark:border-red-500 text-red-700 dark:text-red-200 p-3 mb-6 rounded-sm text-sm">
              {loginError}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest py-4 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-300">
      <AdminNavbar onLogout={handleLogout} />
      <main className="flex-grow">
        <Outlet context={{ token }} />
      </main>
    </div>
  );
}
