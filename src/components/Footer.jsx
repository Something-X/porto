import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp, FaHeart } from 'react-icons/fa';
import { HiArrowUp } from 'react-icons/hi';

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/Something-X', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/', label: 'LinkedIn' },
  { icon: FaWhatsapp, href: 'https://wa.me/62', label: 'WhatsApp' },
];

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative bg-white dark:bg-dark-900 border-t border-slate-100 dark:border-dark-700">
        {/* Top gradient line */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo & Copyright */}
            <div className="text-center md:text-left">
              <a href="#home" className="text-xl font-bold mb-2 inline-block">
                <span className="gradient-text">Riko</span>
                <span className="text-slate-800 dark:text-white">.dev</span>
              </a>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 justify-center md:justify-start">
                © 2026 Made with <FaHeart className="text-red-500 text-xs" /> by Riko Adi Pratama
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-100 dark:border-dark-600 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-primary-50 dark:hover:bg-primary-500/10 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-200 dark:hover:border-primary-500/20 transition-all duration-300 hover:-translate-y-1"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        id="back-to-top"
        className={`fixed bottom-8 right-8 w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-neon flex items-center justify-center z-40 transition-all duration-500 hover:shadow-neon-lg hover:-translate-y-1 ${
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <HiArrowUp size={20} />
      </button>
    </>
  );
};

export default Footer;
