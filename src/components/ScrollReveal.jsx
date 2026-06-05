import { useInView } from 'react-intersection-observer';

const ScrollReveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 700,
  threshold = 0.1,
  className = '' 
}) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true,
  });

  const directionMap = {
    up: 'translate-y-10',
    down: '-translate-y-10',
    left: '-translate-x-10',
    right: 'translate-x-10',
    none: 'translate-y-0',
  };

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate(0, 0)' : undefined,
      }}
    >
      <div
        className={`${!inView ? `${directionMap[direction]} opacity-0` : 'translate-y-0 opacity-100'}`}
        style={{
          transition: `all ${duration}ms ease-out ${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ScrollReveal;
