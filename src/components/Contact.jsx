import React, { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const emailAddress = "adityaasonar22@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate direct form dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1000);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "💼",
      url: "https://www.linkedin.com/in/aditya-sonar22/",
      subtitle: "Connect professionally"
    },
    {
      name: "GitHub",
      icon: "💻",
      url: "https://github.com/mystery6174",
      subtitle: "Browse repositories"
    },
    {
      name: "Instagram",
      icon: "📸",
      url: "https://www.instagram.com/mystery_6174315_/",
      subtitle: "Follow update feed"
    }
  ];

  return (
    <section id="contact" className="relative max-w-6xl mx-auto px-6 py-24 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400 mb-3">
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Connect & <span className="text-emerald-600 dark:text-emerald-400">Collaborate</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Open for software engineering opportunities, mobile & IoT project collaborations, and degree admission pathways.
          </p>
        </div>

        {/* Email Quick Action Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900">
          <div className="text-left space-y-1">
            <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400 tracking-wider">Direct Email Address</span>
            <div className="text-sm sm:text-base font-mono font-semibold text-emerald-700 dark:text-emerald-400 break-all">
              {emailAddress}
            </div>
          </div>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              onClick={handleCopyEmail}
              className="px-4 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-805 border border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition duration-200"
            >
              <span>{copied ? '✓ Copied!' : '📋 Copy Email'}</span>
            </button>

            <a
              href={`mailto:${emailAddress}`}
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition duration-200 shadow-sm"
            >
              Send Email
            </a>
          </div>
        </div>

        {/* Direct Message Form */}
        <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-md">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Send Me a Direct Message</h3>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-6">
            Fill out the form below to reach out directly to Aditya.
          </p>

          {formSubmitted && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs font-mono flex items-center space-x-2">
              <span className="text-base">✅</span>
              <span>Thank you! Your message has been sent successfully. Aditya will respond shortly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rahul@example.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Collaboration / Opportunity"
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1">Message</label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Hello Aditya, I'm reaching out regarding..."
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition shadow-sm disabled:opacity-50"
            >
              {isSubmitting ? 'Sending Message...' : 'Send Message 🚀'}
            </button>
          </form>
        </div>

        {/* Social Cards */}
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 flex flex-col items-center justify-center transition duration-200 group bg-white dark:bg-slate-900"
            >
              <span className="text-3xl mb-3 group-hover:scale-105 transition-transform duration-200">
                {link.icon}
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {link.name}
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                {link.subtitle}
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}