import { useEffect, useState } from 'react';
import { HiArrowDown, HiMail } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import LightRays from './LightRays';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-dark-900"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 hero-gradient"></div>
      <div className="absolute inset-0 bg-grid"></div>
      
      {/* LightRays Background */}
      <div className="absolute inset-0 z-0 opacity-60 dark:opacity-40">
        <LightRays
          raysOrigin="top-center"
          raysColor="#3b82f6"
          raysSpeed={0.6}
          lightSpread={1.2}
          rayLength={2.5}
          pulsating={true}
          fadeDistance={1.2}
          saturation={1.2}
          followMouse={true}
          mouseInfluence={0.15}
          noiseAmount={0.02}
          distortion={0.1}
        />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/10 dark:bg-primary-400/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 dark:bg-purple-400/5 rounded-full blur-3xl animate-float-delayed"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <div
            className={`mb-8 transition-all duration-1000 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative group">
              {/* Animated ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-primary-500 via-purple-500 to-cyan-500 rounded-full opacity-50 group-hover:opacity-100 blur-md transition-all duration-500 animate-spin-slow"></div>
              <div className="gradient-border">
                <img
                  src="https://avatars.githubusercontent.com/u/187284339?v=4"
                  alt="Riko Adi Pratama"
                  className="w-36 h-36 sm:w-40 sm:h-40 rounded-full object-cover bg-white dark:bg-dark-800"
                  loading="eager"
                />
              </div>
              {/* Status indicator */}
              <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-400 rounded-full border-4 border-white dark:border-dark-900 animate-pulse"></div>
            </div>
          </div>

          {/* Badge */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Available for opportunities
            </span>
          </div>

          {/* Name */}
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 transition-all duration-1000 delay-300 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-slate-800 dark:text-white">Hi, I'm </span>
            <span className="gradient-text">Riko Adi Pratama</span>
          </h1>

          {/* Job Title */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-600 dark:text-slate-300 mb-6">
              Full Stack Web Developer
            </h2>
          </div>

          {/* Description */}
          <p
            className={`max-w-2xl text-base sm:text-lg text-slate-500 dark:text-slate-400 mb-10 leading-relaxed transition-all duration-1000 delay-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Lulusan SMKN 1 Dlanggu jurusan RPL dari Jawa Timur yang passionate dalam membangun aplikasi web modern & inovatif. 
            Berpengalaman dengan React, Laravel, dan berbagai teknologi web terkini.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-[900ms] ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <button
              onClick={() => scrollTo('projects')}
              id="cta-projects"
              className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-2xl font-semibold text-sm transition-all duration-300 hover:shadow-neon-lg hover:-translate-y-1 flex items-center gap-2 justify-center overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Lihat Project
                <HiArrowDown className="group-hover:translate-y-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button
              onClick={() => scrollTo('contact')}
              id="cta-contact"
              className="group px-8 py-4 border-2 border-slate-200 dark:border-dark-600 hover:border-primary-500 dark:hover:border-primary-500 text-slate-700 dark:text-slate-200 rounded-2xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center gap-2 justify-center"
            >
              <HiMail className="text-primary-500" />
              Hubungi Saya
            </button>
          </div>

          {/* GitHub stats */}
          <div
            className={`mt-12 flex items-center gap-6 transition-all duration-1000 delay-[1100ms] ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <a
              href="https://github.com/Something-X"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300"
            >
              <FaGithub size={18} />
              <span>10 Repositories</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
            <span className="text-sm text-slate-500 dark:text-slate-400">12 Followers</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <span className="text-xs text-slate-400 dark:text-slate-500 tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-slate-300 dark:border-slate-600 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-500 rounded-full animate-slide-up"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
