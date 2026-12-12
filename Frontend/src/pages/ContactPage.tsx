import { useState, useEffect } from 'react';
import { MessageCircle, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import {
  submitContact,
  type ContactProjectTypeOption,
  type SiteProfileData,
} from '../api/portfolioApi';
import './ContactPage.css';

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const DEFAULT_PROJECT_TYPES: ContactProjectTypeOption[] = [
  { value: 'site', label: 'Web Development' },
  { value: 'rag', label: 'RAG Pipeline' },
  { value: 'Web App', label: 'Web App' },
  { value: 'full stack', label: 'Full-Stack Application' },
  { value: 'e-commerce', label: 'E-Commerce' },
  { value: 'Website', label: 'Website Maintenance' },
  { value: 'add-ons', label: 'Website Add-Ons' },
  { value: 'voice-bot', label: 'Voice Bot' },
  { value: 'other', label: 'Other' },
];

export default function ContactPage({
  profile,
  projectTypes,
}: {
  profile?: SiteProfileData | null;
  projectTypes?: ContactProjectTypeOption[];
}) {
  const typeOptions =
    projectTypes && projectTypes.length > 0 ? projectTypes : DEFAULT_PROJECT_TYPES;
  const contactEmail = profile?.dev_email || '';
  const contactWhatsapp =
    profile?.dev_whatsapp_link ||
    (profile?.dev_whatsapp ? `https://wa.me/${profile.dev_whatsapp.replace(/[^\d]/g, '')}` : '');
  const contactGithub = profile?.dev_github_link || '';
  const contactLinkedin = profile?.dev_linkedin_link || '';
  const contactLocation = profile?.location || '';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    projectType: typeOptions[0].value,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submitError, setSubmitError] = useState<string>('');

  useEffect(() => {
    document.title = `Contact — ${profile?.name || 'Portfolio'}`;
  }, [profile?.name]);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      newErrors.message = 'Please describe your project in at least 10 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setSubmitError('');
    try {
      await submitContact({
        sender_name: form.name.trim(),
        sender_email: form.email.trim(),
        project_type: form.projectType,
        sender_message: form.message.trim(),
      });
      setStatus('success');
    } catch {
      setStatus('error');
      setSubmitError('Could not send your message right now. Please try again or reach out via email.');
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', projectType: typeOptions[0].value, message: '' });
    setErrors({});
    setSubmitError('');
    setStatus('idle');
  };

  return (
    <main className="contact-page">
      {/* Page Header */}
      <section className="contact-header">
        <div className="container">
          <span className="contact-label font-mono">/ GET IN TOUCH</span>
          <h1 className="contact-heading font-heading">
            Let's Build Something<br />
            <span className="contact-heading-lime">Extraordinary.</span>
          </h1>
          <p className="contact-desc">
            Have a project in mind? I'd love to hear about it. Fill in the form or reach out directly — I typically respond within 24 hours.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="contact-grid">
          {/* Left: Form */}
          <div className="contact-form-col">
            {status === 'success' ? (
              <div className="contact-success">
                <div className="contact-success__icon">
                  <CheckCircle size={40} color="var(--lime)" />
                </div>
                <h2 className="contact-success__title font-heading">Message received!</h2>
                <p className="contact-success__text">
                  Thanks for reaching out. Your enquiry has been saved and I'll get back to you as soon as possible.
                </p>
                <button onClick={handleReset} className="contact-reset-btn font-heading">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form">
                {/* Name */}
                <div className="form-field">
                  <label htmlFor="cf-name" className="form-label font-mono">Your Name *</label>
                  <input
                    id="cf-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => { setForm({ ...form, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: undefined }); }}
                    placeholder="e.g. Arjit Kumar"
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'cf-name-err' : undefined}
                  />
                  {errors.name && <span id="cf-name-err" className="form-error font-mono">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="form-field">
                  <label htmlFor="cf-email" className="form-label font-mono">Email Address *</label>
                  <input
                    id="cf-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: undefined }); }}
                    placeholder="you@example.com"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'cf-email-err' : undefined}
                  />
                  {errors.email && <span id="cf-email-err" className="form-error font-mono">{errors.email}</span>}
                </div>

                {/* Project type */}
                <div className="form-field">
                  <label htmlFor="cf-type" className="form-label font-mono">Project Type</label>
                  <select
                    id="cf-type"
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="form-input form-select"
                  >
                    {typeOptions.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="form-field">
                  <label htmlFor="cf-msg" className="form-label font-mono">Your Message *</label>
                  <textarea
                    id="cf-msg"
                    value={form.message}
                    onChange={(e) => { setForm({ ...form, message: e.target.value }); if (errors.message) setErrors({ ...errors, message: undefined }); }}
                    placeholder="Tell me about your project, timeline, and goals..."
                    rows={6}
                    className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'cf-msg-err' : undefined}
                  />
                  {errors.message && <span id="cf-msg-err" className="form-error font-mono">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="form-submit"
                >
                  {status === 'loading' ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                {status === 'error' && submitError && (
                  <div className="contact-demo-notice" role="alert">
                    <AlertCircle size={15} color="var(--muted)" />
                    <p>{submitError}</p>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Right: Contact info */}
          <div className="contact-info-col">
            <div className="contact-info-card">
              <h3 className="contact-info-title font-heading">Other Ways to Reach Me</h3>

              {contactEmail && (
                <a href={`mailto:${contactEmail}`} className="contact-method">
                  <div className="contact-method__icon"><Mail size={20} /></div>
                  <div>
                    <span className="contact-method__label font-mono">Email</span>
                    <span className="contact-method__val">{contactEmail}</span>
                  </div>
                </a>
              )}

              {contactWhatsapp && (
                <a href={contactWhatsapp} target="_blank" rel="noopener noreferrer" className="contact-method">
                  <div className="contact-method__icon"><MessageCircle size={20} /></div>
                  <div>
                    <span className="contact-method__label font-mono">WhatsApp</span>
                    <span className="contact-method__val">{profile?.dev_whatsapp || 'Send a message'}</span>
                  </div>
                </a>
              )}

              {contactGithub && (
                <a href={contactGithub} target="_blank" rel="noopener noreferrer" className="contact-method">
                  <div className="contact-method__icon"><GithubIcon size={20} /></div>
                  <div>
                    <span className="contact-method__label font-mono">GitHub</span>
                    <span className="contact-method__val">View my repositories</span>
                  </div>
                </a>
              )}

              {contactLinkedin && (
                <a href={contactLinkedin} target="_blank" rel="noopener noreferrer" className="contact-method">
                  <div className="contact-method__icon"><LinkedinIcon size={20} /></div>
                  <div>
                    <span className="contact-method__label font-mono">LinkedIn</span>
                    <span className="contact-method__val">Connect with me</span>
                  </div>
                </a>
              )}
            </div>

            {contactLocation && (
              <div className="contact-location-card">
                <span className="contact-location-label font-mono">Based in</span>
                <p className="contact-location-name font-heading">{contactLocation}</p>
                <p className="contact-location-note font-mono">Available for remote work worldwide</p>
              </div>
            )}

            <div className="contact-availability-card">
              <div className="contact-avail-dot" />
              <div>
                <span className="contact-avail-label font-mono">
                  {profile?.is_available === false ? 'Currently booked' : 'Currently available'}
                </span>
                <p className="contact-avail-text">
                  {profile?.availibility || ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

