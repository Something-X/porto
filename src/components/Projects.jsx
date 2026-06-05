import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { HiExternalLink } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';

const projects = [
  {
    title: 'NihonGO! Flash Card',
    description: 'Aplikasi pembelajaran bahasa Jepang interaktif dengan flash-card quiz, progress tracking, dan adaptive learning system.',
    tech: ['React', 'Laravel', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/Something-X/Nihonggo',
    gradient: 'from-rose-500 to-orange-500',
    emoji: '🇯🇵',
    category: 'fullstack',
  },
  {
    title: 'Garasi Smart',
    description: 'Sistem IoT smart garage automation menggunakan Python dengan sensor control dan monitoring dashboard real-time.',
    tech: ['Python', 'Flask', 'IoT', 'SQLite'],
    github: 'https://github.com/Something-X/Garasi-Smart',
    gradient: 'from-green-500 to-emerald-500',
    emoji: '🏠',
    category: 'iot',
  },
  {
    title: 'Local Cloud Storage',
    description: 'Sistem cloud storage lokal untuk sekolah dengan file management, preview dokumen, dan admin dashboard responsif.',
    tech: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/Something-X/local-cloud',
    gradient: 'from-blue-500 to-cyan-500',
    emoji: '☁️',
    category: 'fullstack',
  },
  {
    title: 'Sky Booking',
    description: 'Platform booking tiket pesawat online dengan pencarian flight, manajemen reservasi, dan sistem pembayaran.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/Something-X/Sky_Booking',
    gradient: 'from-violet-500 to-purple-500',
    emoji: '✈️',
    category: 'fullstack',
  },
  {
    title: 'MojokertoanNews',
    description: 'Portal berita daerah Mojokerto dengan CMS modern, kategori berita, dan tampilan responsif.',
    tech: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Something-X/MojokertoanNews-main',
    gradient: 'from-amber-500 to-yellow-500',
    emoji: '📰',
    category: 'frontend',
  },
  {
    title: 'Sepatu Store',
    description: 'E-commerce toko sepatu dengan katalog produk, keranjang belanja, dan admin panel untuk manajemen toko.',
    tech: ['Laravel', 'Blade', 'MySQL', 'CSS'],
    github: 'https://github.com/Something-X/sepatu',
    gradient: 'from-pink-500 to-rose-500',
    emoji: '👟',
    category: 'fullstack',
  },
];

const categories = [
  { key: 'all', label: 'Semua' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'iot', label: 'IoT' },
];

const ProjectCard = ({ project, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className="group relative rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600 overflow-hidden hover:shadow-neon-lg transition-all duration-500 hover:-translate-y-2"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.7s ease-out ${index * 100}ms`,
      }}
    >
      {/* Card Header - Gradient */}
      <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}></div>
        </div>
        
        {/* Emoji */}
        <span className="text-7xl group-hover:scale-125 transition-transform duration-500 filter drop-shadow-lg">
          {project.emoji}
        </span>

        {/* Hover overlay with links */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
            aria-label={`GitHub repo for ${project.title}`}
          >
            <FaGithub size={22} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
            aria-label={`Demo for ${project.title}`}
          >
            <HiExternalLink size={22} />
          </a>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 text-xs font-medium rounded-full bg-slate-50 dark:bg-dark-600 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-dark-500"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom action */}
      <div className="px-6 pb-6">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-300 group/link"
        >
          <FaGithub size={16} />
          Lihat di GitHub
          <HiExternalLink className="opacity-0 group-hover/link:opacity-100 -translate-x-2 group-hover/link:translate-x-0 transition-all duration-300" size={14} />
        </a>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 lg:py-32 bg-slate-50/50 dark:bg-dark-800/50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-100/30 dark:bg-blue-500/5 rounded-full blur-3xl translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 mb-4">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400">
              Koleksi project terbaik yang telah saya kerjakan
            </p>
          </div>
        </ScrollReveal>

        {/* Filter */}
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(cat.key)}
                className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat.key
                    ? 'bg-primary-500 text-white shadow-neon'
                    : 'bg-white dark:bg-dark-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-dark-600 hover:border-primary-300 dark:hover:border-primary-500/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
