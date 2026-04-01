import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../utils/api';
import getAssetUrl from '../utils/getAssetUrl';
import { pageTransition } from '../utils/motion';

const initialForm = {
  title: '',
  slug: '',
  shortDescription: '',
  image: '',
  liveUrl: '',
  githubUrl: ''
};

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

function AdminDashboardPage() {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const imagePreviewUrl = useMemo(() => (imageFile ? URL.createObjectURL(imageFile) : ''), [imageFile]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const loadDashboard = async () => {
    try {
      const [projectsResponse, messagesResponse] = await Promise.all([api.get('/projects'), api.get('/contact')]);
      setProjects(projectsResponse.data);
      setMessages(messagesResponse.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setImageFile(null);
  };

  const hydrateForm = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      slug: project.slug,
      shortDescription: project.shortDescription,
      image: project.image,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl
    });
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    const payload = new FormData();
    payload.append('title', formData.title);
    payload.append('slug', formData.slug || slugify(formData.title));
    payload.append('shortDescription', formData.shortDescription);
    payload.append('image', formData.image);
    payload.append('liveUrl', formData.liveUrl);
    payload.append('githubUrl', formData.githubUrl);

    if (imageFile) {
      payload.append('imageFile', imageFile);
    }

    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Project updated');
      } else {
        await api.post('/projects', payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Project created');
      }

      resetForm();
      loadDashboard();
    } catch (error) {
      const firstError = error.response?.data?.errors?.[0]?.msg;
      toast.error(firstError || error.response?.data?.message || 'Unable to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      toast.success('Project deleted');
      if (editingId === id) resetForm();
      loadDashboard();
    } catch (error) {
      toast.error('Unable to delete project');
    }
  };

  const logout = () => {
    localStorage.removeItem('portfolio_admin_token');
    localStorage.removeItem('portfolio_admin_name');
    window.location.href = '/';
  };

  return (
    <motion.div className="admin-dashboard-shell" {...pageTransition}>
      <header className="admin-header">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Portfolio CMS</h1>
        </div>
        <button type="button" className="secondary-button" onClick={logout}>
          Logout
        </button>
      </header>

      {loading ? (
        <div className="admin-card">Loading dashboard...</div>
      ) : (
        <div className="admin-grid">
          <section className="admin-card">
            <div className="admin-card-header">
              <h2>{editingId ? 'Edit Project' : 'Add Project'}</h2>
              {editingId ? (
                <button type="button" className="text-button" onClick={resetForm}>
                  Clear
                </button>
              ) : null}
            </div>
            <form className="admin-form project-form" onSubmit={handleSubmit}>
              <label>Title<input value={formData.title} onChange={(event) => setFormData((prev) => ({ ...prev, title: event.target.value }))} required /></label>
              <label>Short Description<textarea value={formData.shortDescription} onChange={(event) => setFormData((prev) => ({ ...prev, shortDescription: event.target.value }))} required /></label>
              <label>
                Project Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => setImageFile(event.target.files?.[0] || null)}
                />
              </label>
              <label>
                Image URL Fallback
                <input
                  value={formData.image}
                  onChange={(event) => setFormData((prev) => ({ ...prev, image: event.target.value }))}
                  placeholder="Optional if no file is uploaded"
                />
              </label>
              {imageFile ? <p className="field-hint">Selected file: {imageFile.name}</p> : null}
              {imagePreviewUrl ? (
                <div className="admin-image-preview">
                  <img src={imagePreviewUrl} alt="Selected project preview" />
                </div>
              ) : null}
              {!imagePreviewUrl && formData.image ? (
                <div className="admin-image-preview">
                  <img src={getAssetUrl(formData.image)} alt="Current project preview" />
                </div>
              ) : null}
              <p className="field-hint">The slug is created automatically from the title. Only the image, short summary, and links are needed for the current project cards.</p>
              <label>Live URL<input value={formData.liveUrl} onChange={(event) => setFormData((prev) => ({ ...prev, liveUrl: event.target.value }))} /></label>
              <label>GitHub URL<input value={formData.githubUrl} onChange={(event) => setFormData((prev) => ({ ...prev, githubUrl: event.target.value }))} /></label>
              <button type="submit" className="primary-button full-width" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}</button>
            </form>
          </section>

          <section className="admin-card">
            <h2>Projects</h2>
            <div className="admin-list">
              {projects.length ? projects.map((project) => (
                <article className="admin-list-item" key={project._id}>
                  {project.image ? (
                    <div className="admin-list-thumb">
                      <img src={getAssetUrl(project.image)} alt={project.title} />
                    </div>
                  ) : null}
                  <div>
                    <strong>{project.title}</strong>
                    <p>{project.shortDescription}</p>
                  </div>
                  <div className="admin-actions">
                    <button type="button" className="text-button" onClick={() => hydrateForm(project)}>Edit</button>
                    <button type="button" className="text-button danger" onClick={() => handleDelete(project._id)}>Delete</button>
                  </div>
                </article>
              )) : <p className="empty-state">No projects yet. Add the first one from the form.</p>}
            </div>
          </section>

          <section className="admin-card admin-messages">
            <h2>Contact Messages</h2>
            <div className="admin-list">
              {messages.length ? messages.map((message) => (
                <article className="admin-list-item message-card" key={message._id}>
                  <div>
                    <strong>{message.subject}</strong>
                    <p>{message.name} | {message.email}</p>
                    <p>{message.message}</p>
                  </div>
                  <small>{new Date(message.createdAt).toLocaleString()}</small>
                </article>
              )) : <p className="empty-state">Messages from the portfolio contact form will appear here.</p>}
            </div>
          </section>
        </div>
      )}
    </motion.div>
  );
}

export default AdminDashboardPage;
