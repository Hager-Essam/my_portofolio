import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useRef } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import profileImage from '../assets/me.jpeg';
import { fadeUpItem } from './motion/Reveal';
import './Hero.css';

const Hero = () => {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);

  // Scroll-linked depth: the copy drifts up and fades while the portrait
  // lags behind, creating a soft parallax as the next section arrives.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  // Pointer parallax, kept to a few pixels so it reads as depth, not motion.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 70, damping: 18, mass: 0.4 });
  const springY = useSpring(pointerY, { stiffness: 70, damping: 18, mass: 0.4 });
  const portraitX = useTransform(springX, [-0.5, 0.5], [-9, 9]);
  const tiltY = useTransform(springY, [-0.5, 0.5], [-9, 9]);
  const ambientX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const ambientY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const badges = [
    '• Full-Stack Development',
    '• Backend Engineering',
    '• Real-World Projects',
    '• Clean Architecture',
  ];

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/Hager-Essam', label: 'GitHub' },
    { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/hager-essam-he/', label: 'LinkedIn' },
    {
      icon: <FaEnvelope />,
      url: 'https://mail.google.com/mail/?view=cm&fs=1&to=hageressam23720@gmail.com&su=Portfolio%20Inquiry',
      label: 'Email',
    },
    { icon: <FaWhatsapp />, url: 'https://wa.me/201020847912', label: 'WhatsApp' },
  ];

  const scrollToContact = () => {
    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div
      className="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div
        className="hero-ambient"
        aria-hidden="true"
        style={reducedMotion ? undefined : { x: ambientX, y: ambientY }}
      >
        <span className="hero-orb hero-orb-one" />
        <span className="hero-orb hero-orb-two" />
        <span className="hero-grid" />
        <span className="hero-spark hero-spark-one" />
        <span className="hero-spark hero-spark-two" />
        <span className="hero-spark hero-spark-three" />
      </motion.div>

      <motion.div
        className="hero-content"
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            Open to opportunities
          </span>
          <span className="hero-eyebrow-divider" aria-hidden="true" />
          <span className="hero-location">Based in Giza, Egypt</span>
        </motion.div>

        <motion.div
          className="profile-image-container"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          style={reducedMotion ? undefined : { y: portraitY }}
        >
          <motion.div
            className="profile-parallax"
            style={reducedMotion ? undefined : { x: portraitX, y: tiltY }}
          >
            <div className="profile-image">
              <div className="profile-placeholder">
                <img src={profileImage} alt="Hager Essam" />
              </div>
            </div>
            <span className="profile-ring" aria-hidden="true" />
          </motion.div>
        </motion.div>

        <h1 className="hero-title">
          <span className="hero-name-line">
            <span className="name-highlight">Hager Essam</span>
          </span>
          <span className="hero-role-line">
            Software Engineer &amp; Full-Stack Developer
          </span>
        </h1>

        <motion.p
          className="hero-description"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
        >
          I build scalable and impactful web applications that solve real-world problems.
          With experience in React, Angular, Node.js, and modern backend technologies,
          I focus on clean architecture, efficient APIs, database design, and creating
          reliable user experiences.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.a
            href="/Hager-Essam-CV.pdf"
            download="Hager-Essam-CV.pdf"
            className="btn btn-primary"
            whileHover={reducedMotion ? undefined : { y: -3 }}
            whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          >
            <span>DOWNLOAD CV</span>
            <span className="btn-icon" aria-hidden="true">↓</span>
          </motion.a>

          <motion.button
            className="btn btn-secondary"
            whileHover={reducedMotion ? undefined : { y: -3 }}
            whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            onClick={scrollToContact}
          >
            <span>CONTACT ME</span>
            <span className="btn-icon" aria-hidden="true">→</span>
          </motion.button>
        </motion.div>

        <motion.div
          className="hero-badges"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.82 } },
          }}
        >
          {badges.map((badge) => (
            <motion.span key={badge} className="badge" variants={fadeUpItem}>
              {badge}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          className="hero-socials"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.98 } },
          }}
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              data-label={social.label}
              variants={fadeUpItem}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        className="hero-scroll"
        href="#skills"
        aria-label="Scroll to skills"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.35 }}
      >
        <span className="hero-scroll-label">Scroll</span>
        <span className="hero-scroll-track" aria-hidden="true">
          <span className="hero-scroll-thumb" />
        </span>
      </motion.a>
    </div>
  );
};

export default Hero;
