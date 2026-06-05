import { useInView } from 'react-intersection-observer';
import { HiAcademicCap, HiBadgeCheck, HiBriefcase, HiCode } from 'react-icons/hi';
import ScrollReveal from './ScrollReveal';

const experiences = [
  {
    year: '2026',
    title: 'Full Stack Developer',
    subtitle: 'NihonGO! & Portfolio',
    description: 'Membangun aplikasi flash-card bahasa Jepang dengan React + Laravel, cloud storage lokal, dan portfolio personal modern.',
    icon: HiCode,
    color: 'from-primary-500 to-blue-600',
    type: 'project',
  },
  {
    year: '2025 - 2026',
    title: 'Web Development',
    subtitle: 'Multiple Projects',
    description: 'Mengembangkan Sky Booking, MojokertoanNews, Perpustakaan Digital, dan Minimarket POS system.',
    icon: HiBriefcase,
    color: 'from-purple-500 to-violet-600',
    type: 'work',
  },
  {
    year: '2025',
    title: 'IoT & Python Development',
    subtitle: 'Garasi Smart Project',
    description: 'Mempelajari IoT dan Python untuk membangun sistem smart garage automation dengan sensor monitoring.',
    icon: HiBadgeCheck,
    color: 'from-emerald-500 to-teal-600',
    type: 'certificate',
  },
  {
    year: '2024',
    title: 'Memulai Programming',
    subtitle: 'Project Pertama',
    description: 'Memulai perjalanan programming dengan belajar HTML, CSS, PHP, dan Laravel. Membuat project pertama Sepatu Store.',
    icon: HiAcademicCap,
    color: 'from-amber-500 to-orange-600',
    type: 'education',
  },
];

const TimelineItem = ({ item, index, isLeft }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`relative flex items-center mb-8 md:mb-12 ${
        isLeft ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.7s ease-out ${index * 150}ms`,
      }}
    >
      {/* Timeline dot */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-dark-900`}>
          <item.icon className="text-white" size={20} />
        </div>
      </div>

      {/* Content card */}
      <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${isLeft ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16'}`}>
        <div className="group p-6 rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600 hover:shadow-neon transition-all duration-500 hover:-translate-y-1">
          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${item.color} text-white mb-3`}>
            {item.year}
          </span>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">
            {item.title}
          </h3>
          <p className="text-sm font-medium text-primary-500 dark:text-primary-400 mb-3">
            {item.subtitle}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-white dark:bg-dark-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-100/30 dark:bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 mb-4">
              Perjalanan
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4">
              Experience <span className="gradient-text">Timeline</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400">
              Perjalanan saya dalam dunia programming dan teknologi
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[2.25rem] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-purple-500 to-cyan-500 opacity-20"></div>

          {experiences.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              index={index}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
