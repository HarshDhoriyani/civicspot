import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePhone } from '../utils/helpers';
import authService from '../services/authService';

const DEPARTMENTS = [
  'Municipal Corporation',
  'Public Works Department',
  'Electricity Board',
  'Water Supply Board',
  'Sanitation Department',
  'Roads & Transport',
  'Urban Development',
  'Other',
];

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    department: '',
    officialId: '',
    adminAccessCode: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [bootstrapAllowed, setBootstrapAllowed] = useState(null);

  const { registerAdmin, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    authService.getAdminRegistrationStatus()
      .then((response) => {
        if (active) setBootstrapAllowed(response.data.bootstrapAllowed);
      })
      .catch(() => {
        if (active) {
          setError('Unable to verify admin registration status. Please try again later.');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || formData.name.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!validatePhone(formData.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }
    if (!formData.department) {
      setError('Please select your department');
      return;
    }
    if (!formData.officialId.trim()) {
      setError('Official ID is required');
      return;
    }
    if (bootstrapAllowed && !isAdmin && !formData.adminAccessCode.trim()) {
      setError('Government access code is required');
      return;
    }

    setLoading(true);
    try {
      const registerData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        department: formData.department,
        officialId: formData.officialId
      };
      if (bootstrapAllowed && !isAdmin) {
        registerData.adminAccessCode = formData.adminAccessCode;
      }
      await registerAdmin(registerData);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
            Local knowledge. Coordinated action.
          </h1>
          <p className="text-slate-400 leading-7 mb-8">
            Set up an official account to help review community reports and share progress with residents.
          </p>
          <div className="rounded-2xl border border-amber-glow/15 bg-amber-glow/[0.05] p-5">
            <p className="text-sm font-semibold text-white mb-2">Secure official access</p>
            <p className="text-xs leading-5 text-slate-400">
              Official registration details help connect reports with the right department.
            </p>
          </div>
        </div>
        <p className="text-slate-600 text-xs relative z-10">Authorized government personnel only.</p>
      </div>

      <div className="flex-1 flex items-center justify-center py-8 px-4 sm:px-8 lg:px-10 relative overflow-hidden">
      <div className="hero-glow w-96 h-96 bg-teal-glow/10 top-0 right-0" />
      <div className="hero-glow w-80 h-80 bg-amber-glow/8 bottom-0 left-0" />

      <div className="max-w-4xl w-full relative z-10">
        <div className="glass-strong rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-glow/60 to-transparent" />
          <div className="text-center">
            <div className="lg:hidden flex items-center justify-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-glow/10 border border-amber-glow/25">
                <span className="font-display text-xl font-bold text-amber-light">C</span>
              </div>
              <span className="font-display text-lg font-bold text-white">CivicSpot</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-glow/10 border border-amber-glow/20 text-amber-light text-xs font-semibold mb-4">
              Official Registration
            </div>
            <h2 className="font-display text-3xl font-bold text-white">
              Create an official account
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Add your department details to manage community issues.
            </p>
          </div>

          {error && (
              <div role="alert" className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 animate-shake">
                <p className="text-sm text-red-400">{error}</p>
              </div>
          )}

          {bootstrapAllowed === null && !isAdmin ? (
            <p className="text-center text-sm text-slate-400" role="status">
              Checking admin registration availability...
            </p>
          ) : !bootstrapAllowed && !isAdmin ? (
            <div className="space-y-4 text-center rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm text-slate-400">
                Admin registration is restricted to signed-in administrators. Sign in with an existing admin account to create an official account.
              </p>
              <Link to="/admin-login" className="btn-amber inline-flex justify-center px-6 py-3">
                Admin Sign In
              </Link>
            </div>
          ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="admin-register-name" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <input id="admin-register-name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange} className="input-field" placeholder="Dr. Rajesh Kumar" />
              </div>
              <div>
                <label htmlFor="admin-register-email" className="block text-sm font-medium text-slate-300 mb-2">Official Email</label>
                <input id="admin-register-email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="input-field" placeholder="official@gov.in" />
              </div>
              <div>
                <label htmlFor="admin-register-phone" className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                <input id="admin-register-phone" name="phone" type="tel" autoComplete="tel" required maxLength="10" value={formData.phone} onChange={handleChange} className="input-field" placeholder="9876543210" />
              </div>
              <div>
                <label htmlFor="admin-register-department" className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                <select id="admin-register-department" name="department" required value={formData.department} onChange={handleChange} className="input-field">
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="admin-register-official-id" className="block text-sm font-medium text-slate-300 mb-2">Official ID</label>
                <input id="admin-register-official-id" name="officialId" type="text" required value={formData.officialId} onChange={handleChange} className="input-field" placeholder="GOV-2024-001" />
              </div>
              <div>
                <label htmlFor="admin-register-password" className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <input id="admin-register-password" name="password" type="password" autoComplete="new-password" required value={formData.password} onChange={handleChange} className="input-field" placeholder="••••••••" />
              </div>
              <div>
                <label htmlFor="admin-register-confirm-password" className="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
                <input id="admin-register-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" required value={formData.confirmPassword} onChange={handleChange} className="input-field" placeholder="••••••••" />
              </div>
              {bootstrapAllowed && !isAdmin && <div className="sm:col-span-2">
                <label htmlFor="admin-register-access-code" className="block text-sm font-medium text-slate-300 mb-2">
                  Initial Admin Setup Code
                </label>
                <input id="admin-register-access-code" name="adminAccessCode" type="password" autoComplete="off" required value={formData.adminAccessCode} onChange={handleChange} className="input-field" placeholder="Provided by your department" />
                <p className="mt-1.5 text-xs text-slate-500">This code is only used to create the first admin account.</p>
              </div>}
            </div>

            <button type="submit" disabled={loading} className="btn-amber w-full py-3.5 mt-2">
              {loading ? 'Creating account...' : 'Register Official Account →'}
            </button>
          </form>
          )}

          <div className="divider-gradient" />

          <div className="text-center space-y-3">
            {isAdmin && (
              <p className="text-sm text-slate-500">
                Signed in as an administrator. New official accounts will need to sign in separately.
              </p>
            )}
            <Link to="/register" className="inline-block text-xs text-slate-600 hover:text-slate-400 transition">
              ← Citizen registration
            </Link>
            {!isAdmin && (
              <Link to="/admin-login" className="block text-xs text-amber-light/70 hover:text-amber-light transition">
                Already an official? Sign in
              </Link>
            )}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;
