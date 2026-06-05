import { useState } from 'react';
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';

const contactInfo = [
  {
    icon: HiMail,
    label: 'Email',
    value: 'rikoadipratama@gmail.com',
    href: 'mailto:rikoadipratama@gmail.com',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+62 xxx-xxxx-xxxx',
    href: 'https://wa.me/62',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'Riko Adi Pratama',
    href: 'https://linkedin.com/in/',
    color: 'from-blue-600 to-blue-700',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: '@Something-X',
    href: 'https://github.com/Something-X',
    color: 'from-gray-700 to-gray-900',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    // Simulate send then open mailto
    setTimeout(() => {
      const mailtoLink = `mailto:rikoadipratama@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
        `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      window.open(mailtoLink, '_blank');
      setSending(false);
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-slate-50/50 dark:bg-dark-800/50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-100/30 dark:bg-primary-500/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 mb-4">
              Kontak
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400">
              Tertarik untuk bekerja sama? Jangan ragu untuk menghubungi saya!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600 hover:shadow-neon transition-all duration-500 hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className="text-white" size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{item.value}</p>
                  </div>
                </a>
              ))}

              {/* Location card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <HiLocationMarker size={20} />
                  <p className="font-semibold">Lokasi</p>
                </div>
                <p className="text-sm opacity-90">Jawa Timur, Indonesia 🇮🇩</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nama lengkap"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-dark-500 bg-slate-50 dark:bg-dark-600 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-dark-500 bg-slate-50 dark:bg-dark-600 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Tentang apa?"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-dark-500 bg-slate-50 dark:bg-dark-600 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tulis pesan Anda..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-dark-500 bg-slate-50 dark:bg-dark-600 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={sending}
                id="contact-submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-purple-600 text-white font-semibold text-sm transition-all duration-300 hover:shadow-neon-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Mengirim...
                  </>
                ) : sent ? (
                  <>
                    ✓ Terkirim!
                  </>
                ) : (
                  <>
                    <HiPaperAirplane className="rotate-90" size={18} />
                    Kirim Pesan
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
