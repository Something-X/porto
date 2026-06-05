import { useInView } from 'react-intersection-observer';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaLaravel, 
  FaDatabase, FaGitAlt, FaGithub, FaPython 
} from 'react-icons/fa';
import { SiTailwindcss, SiMysql } from 'react-icons/si';
import ScrollReveal from './ScrollReveal';

const skills = [
  { name: 'HTML', icon: FaHtml5, level: 95, color: '#E34F26', bg: 'bg-orange-50 dark:bg-orange-500/10' },
  { name: 'CSS', icon: FaCss3Alt, level: 90, color: '#1572B6', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { name: 'JavaScript', icon: FaJs, level: 85, color: '#F7DF1E', bg: 'bg-yellow-50 dark:bg-yellow-500/10' },
  { name: 'React', icon: FaReact, level: 80, color: '#61DAFB', bg: 'bg-cyan-50 dark:bg-cyan-500/10' },
  { name: 'PHP', icon: FaPhp, level: 90, color: '#777BB4', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
  { name: 'Laravel', icon: FaLaravel, level: 85, color: '#FF2D20', bg: 'bg-red-50 dark:bg-red-500/10' },
  { name: 'MySQL', icon: SiMysql, level: 85, color: '#4479A1', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { name: 'Python', icon: FaPython, level: 70, color: '#3776AB', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { name: 'Git & GitHub', icon: FaGitAlt, level: 80, color: '#F05032', bg: 'bg-orange-50 dark:bg-orange-500/10' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85, color: '#06B6D4', bg: 'bg-cyan-50 dark:bg-cyan-500/10' },
];

const SkillCard = ({ skill, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div
      ref={ref}
      className="group relative p-6 rounded-3xl bg-white dark:bg-dark-700 shadow-glass dark:shadow-glass-dark border border-slate-100 dark:border-dark-600 hover:shadow-neon transition-all duration-500 hover:-translate-y-2"
      style={{ 
        animationDelay: `${index * 100}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.6s ease-out ${index * 80}ms`
      }}
    >
      {/* Icon */}
      <div className="flex items-center gap-4 mb-5">
        <div 
          className={`w-14 h-14 rounded-2xl ${skill.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}
        >
          <skill.icon size={28} style={{ color: skill.color }} />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 dark:text-white">{skill.name}</h3>
          <span className="text-sm text-slate-500 dark:text-slate-400">{skill.level}%</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2.5 bg-slate-100 dark:bg-dark-600 rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: inView ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
            transitionDelay: `${index * 80 + 300}ms`,
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" 
               style={{ backgroundSize: '200% 100%' }}></div>
        </div>
      </div>

      {/* Hover border glow */}
      <div 
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `0 0 30px ${skill.color}15, inset 0 0 30px ${skill.color}05` }}
      ></div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 bg-white dark:bg-dark-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100/30 dark:bg-purple-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 mb-4">
              Keahlian
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-4">
              Tech <span className="gradient-text">Stack</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400">
              Teknologi dan tools yang saya kuasai untuk membangun aplikasi web modern
            </p>
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
