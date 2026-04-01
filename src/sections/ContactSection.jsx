import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle';
import SocialLinks from '../components/common/SocialLinks';
import api from '../utils/api';
import { personalInfo } from '../data/siteContent';

const initialForm = { name: '', email: '', subject: '', message: '' };

const validateContactForm = ({ name, email, subject, message }) => {
  if (name.trim().length < 2) return 'Please enter your name';
  if (!/\S+@\S+\.\S+/.test(email)) return 'Please enter a valid email address';
  if (subject.trim().length < 2) return 'Subject must be at least 2 characters';
  if (message.trim().length < 6) return 'Message must be at least 6 characters';
  return null;
};

function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationMessage = validateContactForm(formData);

    if (validationMessage) {
      toast.error(validationMessage);
      return;
    }

    setSubmitting(true);

    try {
      await api.post('/contact', formData);
      toast.success('Message sent successfully');
      setFormData(initialForm);
    } catch (error) {
      const firstError = error.response?.data?.errors?.[0]?.msg;
      toast.error(firstError || error.response?.data?.message || 'Failed to send your message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-block contact-section" id="contact">
      <SectionTitle eyebrow="Contact" title="Have a role, product idea, or project opportunity?" description="Let's connect. I'm open to building clean, scalable experiences and contributing to product teams that care about quality." />
      <div className="contact-grid contact-balanced">
        <motion.div className="glass-panel contact-copy" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <div className="contact-copy-top">
            <h3>Let&apos;s build something valuable</h3>
            <p>{personalInfo.availability}</p>
            <p>I work well with founders, small businesses, agencies, and engineering teams who want a website or product that looks professional and performs reliably.</p>
          </div>
          <div className="contact-cards">
            <div className="contact-info-card">
              <small>Email</small>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </div>
            <div className="contact-info-card">
              <small>Phone</small>
              <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}>{personalInfo.phone}</a>
            </div>
            <div className="contact-info-card">
              <small>Location</small>
              <span>{personalInfo.location}</span>
            </div>
          </div>
          <SocialLinks links={personalInfo.socialLinks} compact />
        </motion.div>

        <motion.form className="glass-panel contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <label>Name<input name="name" value={formData.name} onChange={handleChange} minLength="2" required /></label>
          <label>Email<input type="email" name="email" value={formData.email} onChange={handleChange} required /></label>
          <label>Subject<input name="subject" value={formData.subject} onChange={handleChange} minLength="2" required /></label>
          <label>Message<textarea name="message" rows="6" value={formData.message} onChange={handleChange} minLength="6" required /></label>
          <button type="submit" className="primary-button full-width" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'}</button>
        </motion.form>
      </div>
    </section>
  );
}

export default ContactSection;
