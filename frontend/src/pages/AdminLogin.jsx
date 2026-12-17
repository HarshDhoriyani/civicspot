import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login(formData);
      if (response.data.user.role !== 'admin') {
        setError('This portal is for government officials only. Please use the citizen login.');
        return;
      }
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-civic-950 flex relative overflow-hidden">
      <div className="hidden lg:flex flex-col justify-between w-[40%] p-12 relative overflow-hidden border-r border-white/[0.06]"
        style={{ background: 'linear-gradient(160deg, rgba(17,29,51,0.72), rgba(6,11,20,1))' }}>
        <div className="absolute top-0 right-0 w-[460px] h-[460px] rounded-full blur-[120px] pointer-events-none bg-amber-glow/[0.08]" />
        <div className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full blur-[100px] pointer-events-none bg-teal-glow/[0.06]" />
        <Link to="/" className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-glow/10 border border-amber-glow/25">
            <span className="font-display text-xl font-bold text-amber-light">C</span>
          </div>
          <span className="font-display text-xl font-bold text-white">CivicSpot</span>
        </Link>
        <div className="relative z-10 max-w-md">
          <p className="text-amber-light text-xs font-semibold tracking-[0.16em] uppercase mb-4">Government workspace</p>
          <h1 className="text-4xl font-display font-extrabold text-white leading-tight mb-5">
            Turn community reports into visible progress.
          </h1>
          <p className="text-slate-400 leading-7 mb-8">
            Review incoming issues, share updates, and help residents understand what happens next.
          </p>
          <div className="space-y-4">
            {['Prioritize reports from your community', 'Keep residents informed with status updates', 'Coordinate action across departments'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-amber-glow/10 border border-amber-glow/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-light" />
                </span>
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-slate-600 text-xs relative z-10">Authorized government personnel only.</p>
      </div>

      <div className="flex-1 flex items-center justify-center py-10 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
        <div className="hero-glow w-96 h-96 bg-amber-glow/10 top-0 right-0" />
        <div className="hero-glow w-80 h-80 bg-teal-glow/10 bottom-0 left-0" />

      <div className="max-w-md w-full relative z-10">
        <div className="glass-strong rounded-3xl p-6 sm:p-8 space-y-7 shadow-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-glow/60 to-transparent" />
          <div className="text-center">
            <div className="lg:hidden flex items-center justify-center gap-3 mb-7">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-glow/10 border border-amber-glow/25">
                <span className="font-display text-xl font-bold text-amber-light">C</span>
              </div>
              <span className="font-display text-lg font-bold text-white">CivicSpot</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-glow/10 border border-amber-glow/20 text-amber-light text-xs font-semibold mb-4">
              Government Portal
            </div>
            <h2 className="font-display text-3xl font-bold text-white">
              Official Sign In
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Access your department’s CivicSpot workspace.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div role="alert" className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 animate-shake">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="admin-login-email" className="block text-sm font-medium text-slate-300 mb-2">
                Official Email
              </label>
              <input
                id="admin-login-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="official@gov.in"
              />
            </div>

            <div>
              <label htmlFor="admin-login-password" className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field !pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-amber w-full py-3.5">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Access Dashboard →'
              )}
            </button>
          </form>

          <div className="divider-gradient" />

          <div className="text-center space-y-3">
            <p className="text-sm text-slate-500">
              Need an admin account?{' '}
              <Link to="/admin-register" className="text-amber-light hover:text-amber-glow font-semibold transition">
                Register here
              </Link>
            </p>
            <Link to="/login" className="inline-block text-xs text-slate-600 hover:text-slate-400 transition">
              ← Citizen login
            </Link>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default AdminLogin;
