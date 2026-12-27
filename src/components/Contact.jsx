import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);

    // Open pre-filled mail client so the user can send immediately without needing a backend server
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(
      `Hi ${PERSONAL_INFO.name},\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="07 // Contact"
          title="Let’s Connect &"
          highlight="Collaborate"
          subtitle="Open to industrial automation engineering opportunities, PLC & robotics discussions, and plant commissioning collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column — Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <GlassCard hover={false} className="p-6">
              <div
                className="font-mono text-xs uppercase tracking-widest mb-4"
                style={{ color: 'var(--accent-cyan)' }}
              >
                Direct Channels
              </div>

              <div className="space-y-3">
                {/* Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl border transition-all hover:border-cyan-400/50 group"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      background: 'var(--accent-cyan-soft)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className="font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Email
                    </div>
                    <div
                      className="text-sm font-medium truncate group-hover:text-cyan-400 transition-colors"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 opacity-60" style={{ color: 'var(--accent-cyan)' }} />
                </a>

               

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border transition-all hover:border-cyan-400/50 group"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      background: 'var(--accent-cyan-soft)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className="font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      LinkedIn
                    </div>
                    <div
                      className="text-sm font-medium truncate group-hover:text-cyan-400 transition-colors"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {PERSONAL_INFO.linkedinHandle}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 opacity-60" style={{ color: 'var(--accent-cyan)' }} />
                </a>
              </div>

              <div
                className="mt-5 pt-4 border-t flex items-center gap-2 text-xs font-mono"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                <MapPin className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
                <span>Based in {PERSONAL_INFO.location} · {PERSONAL_INFO.currentCompany}</span>
              </div>
            </GlassCard>
          </div>

          {/* Right Column — Validated Contact Form */}
          <div className="lg:col-span-7">
            <GlassCard hover={false} className="p-6 sm:p-8">
              <div
                className="font-mono text-xs uppercase tracking-widest mb-2"
                style={{ color: 'var(--accent-cyan)' }}
              >
                Send a Message
              </div>
              <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
                Fill in the form below. Submitting validates your message and opens your default email client pre-addressed to {PERSONAL_INFO.name}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono uppercase tracking-wider mb-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl text-sm border outline-none transition-colors focus:border-cyan-400"
                      style={{
                        background: 'var(--bg-elevated)',
                        borderColor: errors.name ? '#f87171' : 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono uppercase tracking-wider mb-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl text-sm border outline-none transition-colors focus:border-cyan-400"
                      style={{
                        background: 'var(--bg-elevated)',
                        borderColor: errors.email ? '#f87171' : 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-wider mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Subject *
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g., Automation Engineering Inquiry"
                    className="w-full px-4 py-3 rounded-xl text-sm border outline-none transition-colors focus:border-cyan-400"
                    style={{
                      background: 'var(--bg-elevated)',
                      borderColor: errors.subject ? '#f87171' : 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share details about the role, project, or automation challenge..."
                    className="w-full px-4 py-3 rounded-xl text-sm border outline-none resize-y transition-colors focus:border-cyan-400"
                    style={{
                      background: 'var(--bg-elevated)',
                      borderColor: errors.message ? '#f87171' : 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitted && (
                  <div className="flex items-start gap-2.5 p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <strong>Message validated!</strong> Your email app should open with your pre-filled note to{' '}
                      <span className="font-mono">{PERSONAL_INFO.email}</span>. You can also reset the form or reach out directly via phone or LinkedIn.
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white shadow-lg cursor-pointer transition-all hover:scale-[1.02]"
                    style={{
                      background: 'linear-gradient(120deg, #06b6d4 0%, #2563eb 100%)',
                    }}
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>

                  {submitted && (
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="px-4 py-3.5 rounded-xl text-sm font-medium border cursor-pointer"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Clear Form
                    </button>
                  )}
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
