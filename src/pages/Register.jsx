import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import Button from '../components/ui/Button';
import { getStoredUsers, saveUsers, isEmailRegistered } from '../lib/auth';

const ROLES = [
  { value: 'patient', label: 'Patient' },
  { value: 'doctor', label: 'Doctor' },
  { value: 'pharmacist', label: 'Pharmacist' },
];

export default function Register() {
  const [role, setRole] = useState('patient');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const trimmedName = name?.trim();
    const trimmedEmail = email?.trim();
    if (!trimmedName || !trimmedEmail || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (isEmailRegistered(trimmedEmail)) {
      setError('An account with this email already exists.');
      return;
    }

    setLoading(true);
    try {
      const users = getStoredUsers();
      const newUser = {
        id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
        name: trimmedName,
        email: trimmedEmail.toLowerCase(),
        password,
        role,
      };
      users.push(newUser);
      saveUsers(users);
      setSuccess(true);
      setTimeout(() => navigate('/login', { replace: true }), 1500);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8FAFC]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] mb-4">
            <FiUser className="w-8 h-8 text-[#16A34A]" />
          </div>
          <h1 className="text-3xl font-bold text-[#064E3B]">Create Account</h1>
          <p className="mt-2 text-[#64748B]">Register as patient, doctor, or pharmacist</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border-2 border-[#E2E8F0] shadow-xl p-6 sm:p-8 space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border-2 border-red-200 text-red-700 text-sm font-medium" role="alert">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 rounded-lg bg-green-50 border-2 border-green-200 text-green-700 text-sm font-medium" role="alert">
              Account created successfully. Redirecting to login...
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-[#064E3B] mb-2">Register as</label>
            <div className="flex gap-2 flex-wrap">
              {ROLES.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRole(r.value)}
                  className={`py-2.5 px-5 rounded-lg text-sm font-semibold border-2 transition-all duration-500 ${
                    role === r.value 
                      ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-md' 
                      : 'border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:border-[#16A34A] hover:text-[#16A34A]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#064E3B] mb-2">Full Name</label>
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 border-2 border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#16A34A] focus:border-[#16A34A] transition-all bg-white"
                required
              />
            </div>
          </div>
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
              />
            </div>
          </div>
          <Button type="submit" className="w-full py-3.5" disabled={loading}>
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating account...
              </span>
            ) : (
              'Create Account'
            )}
          </Button>
          <p className="text-center text-sm text-[#64748B]">
            Already have an account? <Link to="/login" className="text-[#16A34A] font-semibold hover:underline">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
