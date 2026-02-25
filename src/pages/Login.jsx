import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock } from 'react-icons/fi';
import Button from '../components/ui/Button';

const ROLE_REDIRECT = {
  admin: '/admin',
  doctor: '/doctor',
  patient: '/patient',
  pharmacist: '/pharmacist',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && user?.role) {
      navigate(ROLE_REDIRECT[user.role] || '/patient', { replace: true });
    }
  }, [isAuthenticated, user?.role, navigate]);

  if (isAuthenticated && user?.role) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8FAFC]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#F0FDF4] border-t-[#16A34A] rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-[#64748B]">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email?.trim() || !password) {
      setError('Invalid email or password');
      return;
    }

    setLoading(true);
    const result = login(email, password);

    if (result.success && result.user) {
      const path = ROLE_REDIRECT[result.user.role] || '/patient';
      navigate(path, { replace: true });
      return;
    }

    setError(result.error || 'Invalid email or password');
    setLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8FAFC]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] mb-4">
            <FiLock className="w-8 h-8 text-[#16A34A]" />
          </div>
          <h1 className="text-3xl font-bold text-[#064E3B]">Welcome to CareLink</h1>
          <p className="mt-2 text-[#64748B]">Sign in with your email and password</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border-2 border-[#E2E8F0] shadow-xl p-6 sm:p-8 space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border-2 border-red-200 text-red-700 text-sm font-medium" role="alert">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-[#064E3B] mb-2">Email</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 border-2 border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#16A34A] focus:border-[#16A34A] transition-all bg-white"
                required
                autoComplete="email"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#064E3B] mb-2">Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border-2 border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#16A34A] focus:border-[#16A34A] transition-all bg-white"
                required
                autoComplete="current-password"
              />
            </div>
          </div>
          <Button type="submit" className="w-full py-3.5" disabled={loading}>
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </Button>
          <p className="text-center text-sm text-[#64748B]">
            Don't have an account? <Link to="/register" className="text-[#16A34A] font-semibold hover:underline">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
