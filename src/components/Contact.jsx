import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  IconCheck,
  IconCopy,
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconSend,
} from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [formPrepared, setFormPrepared] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [ref, isVisible] = useReveal();

  const emailAddress = 'adityaasonar22@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleCopyFormattedMessage = () => {
    const formatted = `To: ${emailAddress}\nSubject: ${formData.subject || 'Portfolio Inquiry'}\nFrom: ${formData.name || 'Visitor'} (${formData.email || 'no-email'})\n\n${formData.message}`;
    navigator.clipboard.writeText(formatted);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nReply-To: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setFormPrepared(true);
    setTimeout(() => setFormPrepared(false), 6000);
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: IconLinkedIn,
      url: 'https://www.linkedin.com/in/aditya-sonar22/',
      subtitle: 'Connect professionally',
    },
    {
      name: 'GitHub',
      icon: IconGitHub,
      url: 'https://github.com/mystery6174',
      subtitle: 'Browse repositories',
    },
    {
      name: 'Instagram',
      icon: IconInstagram,
      url: 'https://www.instagram.com/mystery_6174315_/',
      subtitle: 'Follow update feed',
    },
  ];

  return (
    <section id="contact" className="relative max-w-6xl mx-auto px-6 py-24">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`max-w-5xl mx-auto space-y-10 reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="text-center">
          <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold theme-text-main tracking-tight uppercase">
            Let&apos;s Connect &amp; <span className="opacity-80">Collaborate</span>
          </h2>
          <p className="theme-text-muted text-base md:text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Open for software engineering opportunities, full-stack &amp; mobile projects, and IoT collaborations.
          </p>
        </div>

        {/* Email & Phone Quick Action Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="neu-inset-sm p-3.5 rounded-2xl theme-accent">
              <IconMail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase theme-text-muted tracking-wider">
                Direct Contact
              </span>
              <div className="text-sm sm:text-base font-mono font-semibold theme-text-main break-all">
                {emailAddress}
              </div>
              <div className="text-xs font-mono theme-text-muted mt-0.5">
                +91-993-051-1858 &bull; Thane, Maharashtra
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 flex-shrink-0">
            <button
              onClick={handleCopyEmail}
              className="neu-btn px-4 py-2.5 rounded-xl text-xs font-mono font-semibold theme-text-main inline-flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <IconCheck className="w-3.5 h-3.5 theme-accent" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <IconCopy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${emailAddress}`}
              className="theme-cta px-5 py-2.5 rounded-xl text-xs font-bold"
            >
              Send Email
            </a>
          </div>
        </div>

        {/* Direct Message Form */}
        <div className="glass-panel p-6 sm:p-10 rounded-3xl">
          <h3 className="text-xl font-bold theme-text-main mb-1">Compose a Direct Message</h3>
          <p className="text-xs font-mono theme-text-muted mb-6">
            Opens your email client pre-addressed to Aditya, or copy the formatted message directly.
          </p>

          {formPrepared && (
            <div className="mb-6 p-4 rounded-2xl neu-inset-sm theme-accent text-xs font-mono flex items-center gap-2.5">
              <IconCheck className="w-4 h-4 flex-shrink-0" />
              <span>Your email draft has been opened! You can also email directly at {emailAddress}.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono font-semibold theme-text-soft mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className="neu-inset w-full px-4 py-3 rounded-2xl theme-text-main text-sm placeholder:opacity-50 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold theme-text-soft mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rahul@example.com"
                  className="neu-inset w-full px-4 py-3 rounded-2xl theme-text-main text-sm placeholder:opacity-50 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold theme-text-soft mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Collaboration / Opportunity"
                className="neu-inset w-full px-4 py-3 rounded-2xl theme-text-main text-sm placeholder:opacity-50 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold theme-text-soft mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Hello Aditya, I'm reaching out regarding..."
                className="neu-inset w-full px-4 py-3 rounded-2xl theme-text-main text-sm placeholder:opacity-50 focus:outline-none transition resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="theme-cta flex-1 py-3.5 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <IconSend className="w-4 h-4" />
                <span>Send via Email App</span>
              </button>

              <button
                type="button"
                onClick={handleCopyFormattedMessage}
                className="neu-btn px-5 py-3.5 rounded-2xl font-mono font-semibold text-xs theme-text-main inline-flex items-center justify-center gap-2"
              >
                {copiedMsg ? (
                  <>
                    <IconCheck className="w-4 h-4 theme-accent" />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <IconCopy className="w-4 h-4 theme-accent" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Social Cards */}
        <div className="grid sm:grid-cols-3 gap-5 pt-2">
          {socialLinks.map((link, idx) => {
            const SocialIcon = link.icon;
            return (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 rounded-3xl flex flex-col items-center justify-center group"
              >
                <span className="neu-inset-sm p-3.5 rounded-2xl mb-3 group-hover:scale-105 transition-transform duration-200 theme-accent">
                  <SocialIcon className="w-5 h-5" />
                </span>
                <span className="text-sm font-bold theme-text-main">
                  {link.name}
                </span>
                <span className="text-xs font-mono theme-text-muted mt-1">
                  {link.subtitle}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
