import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { pageTransition } from '../utils/motion';

function AdminLoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const { data } = await api.post('/auth/login', formData);
      localStorage.setItem('portfolio_admin_token', data.token);
      localStorage.setItem('portfolio_admin_name', data.admin.name);
      toast.success('Admin access granted');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div className="admin-auth-shell" {...pageTransition}>
      <div className="admin-auth-card">
        <span className="eyebrow">Admin Panel</span>
        <h1>Manage portfolio content securely.</h1>
        <p>Use the seeded admin credentials from your backend environment file.</p>

        <form onSubmit={handleSubmit} className="admin-form">
          <label>
            Email
            <input type="email" value={formData.email} onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))} required />
          </label>
          <label>
            Password
            <input type="password" value={formData.password} onChange={(event) => setFormData((prev) => ({ ...prev, password: event.target.value }))} required />
          </label>
          <button type="submit" className="primary-button full-width" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </motion.div>
  );
}

export default AdminLoginPage;
