import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { CSSProperties } from 'react';
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaAngular,
  FaEnvelope,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiGraphql,
  SiAxios,
  SiSocketdotio,
  SiJsonwebtokens,
} from 'react-icons/si';
import { EASE_OUT_EXPO, fadeUpItem, MaskedLine, SplitWords } from './motion/Reveal';
import './Skills.css';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const reducedMotion = useReducedMotion();

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: <FaReact />, color: '#61DAFB' },
        { name: 'Angular', icon: <FaAngular />, color: '#DD0031' },
        { name: 'Next.js', icon: <SiNextdotjs />, color: '#e2e8f0' },
        { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
        { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
        { name: 'Express', icon: <SiExpress />, color: '#e2e8f0' },
        { name: 'Python', icon: <FaPython />, color: '#3776AB' },
        { name: 'GraphQL', icon: <SiGraphql />, color: '#E10098' },
        { name: 'Socket.io', icon: <SiSocketdotio />, color: '#e2e8f0' },
        { name: 'JWT', icon: <SiJsonwebtokens />, color: '#e2e8f0' },
      ],
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
        { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
        { name: 'Docker', icon: <FaDocker />, color: '#2496ED' },
        { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
        { name: 'Axios', icon: <SiAxios />, color: '#5A29E4' },
        { name: 'Nodemailer', icon: <FaEnvelope />, color: '#00ADEF' },
      ],
    },
  ];

  const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: EASE_OUT_EXPO,
        staggerChildren: 0.035,
        delayChildren: 0.08,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE_OUT_EXPO },
    },
  };

  return (
    <div className="skills container" ref={ref}>
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
        <div className="section-heading">
          <motion.span className="eyebrow" variants={fadeUpItem}>
            <span className="eyebrow-index">02</span>
            Toolkit
          </motion.span>
          <h2 className="section-title">
            <MaskedLine delay={0.08}>Skills &amp; Technologies</MaskedLine>
          </h2>
        </div>

        <p className="skills-subtitle">
          <SplitWords
            text="The tools I reach for when turning an idea into a shipped product."
            delay={0.12}
          />
        </p>

        <motion.div className="skills-grid" variants={gridVariants}>
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              className="skill-category"
              variants={cardVariants}
            >
              <div className="category-head">
                <h3 className="category-title">{category.title}</h3>
                <span className="category-count">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </div>

              <div className="skills-list">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    style={{ '--skill-color': skill.color } as CSSProperties}
                    variants={skillVariants}
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                  >
                    <div className="skill-icon">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Skills;
