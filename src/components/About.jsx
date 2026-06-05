import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { HiAcademicCap, HiCode, HiLightningBolt } from 'react-icons/hi';
import { FaGraduationCap, FaLaptopCode } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';

const CountUp = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="counter-animate">
      {count}{suffix}
    </span>
  );
};

const About = () => {
  const stats = [
    { icon: HiCode, value: 10, suffix: '+', label: 'Project Selesai', color: 'from-primary-500 to-blue-600' },
    { icon: HiLightningBolt, value: 8, suffix: '+', label: 'Teknologi Dikuasai', color: 'from-purple-500 to-violet-600' },
    { icon: HiAcademicCap, value: 2, suffix: '+', label: 'Tahun Belajar', color: 'from-cyan-500 to-teal-600' },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-slate-50/50 dark:bg-dark-800/50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/30 dark:bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 mb-4">
              Tentang Saya
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Story */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div className="relative p-8 rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600">
                <div className="absolute top-0 left-8 w-12 h-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-b-full"></div>
                
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
                    <FaLaptopCode className="text-primary-500" />
                  </span>
                  Cerita Saya
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Halo! Saya <strong className="text-slate-800 dark:text-white">Riko Adi Pratama</strong>, lulusan 
                  <strong className="text-slate-800 dark:text-white">SMKN 1 Dlanggu jurusan RPL (Rekayasa Perangkat Lunak)</strong> dari 
                  <strong className="text-slate-800 dark:text-white"> Jawa Timur</strong> yang passionate dalam dunia web development. 
                  Saya memulai perjalanan programming sejak 2024 dan sejak itu telah membangun berbagai macam aplikasi web.
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Fokus utama saya adalah <strong className="text-slate-800 dark:text-white">Full Stack Web Development</strong> dengan 
                  keahlian di React untuk frontend dan Laravel untuk backend. Saya selalu bersemangat untuk belajar teknologi baru 
                  dan membangun solusi yang inovatif.
                </p>
              </div>

              <div className="relative p-8 rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600">
                <div className="absolute top-0 left-8 w-12 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-b-full"></div>
                
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center">
                    <FaGraduationCap className="text-purple-500" />
                  </span>
                  Pendidikan
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white">SMKN 1 Dlanggu</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Jurusan Rekayasa Perangkat Lunak (RPL) — Lulus</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - Stats */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="group relative p-8 rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600 hover:shadow-neon transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-500`}>
                      <stat.icon className="text-white" size={28} />
                    </div>
                    <div>
                      <div className="text-4xl font-bold text-slate-800 dark:text-white">
                        <CountUp end={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 font-medium">{stat.label}</p>
                    </div>
                  </div>
                  {/* Hover gradient line */}
                  <div className={`absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r ${stat.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                </div>
              ))}

              {/* Extra info card */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-primary-500 to-purple-600 text-white shadow-neon-lg">
                <p className="text-sm font-medium opacity-90 mb-2">📍 Lokasi</p>
                <p className="text-2xl font-bold">Jawa Timur, Indonesia</p>
                <p className="text-sm opacity-80 mt-2">Terbuka untuk project freelance & kolaborasi</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
