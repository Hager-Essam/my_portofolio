import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaArrowRight } from 'react-icons/fa';
import { EASE_OUT_EXPO, fadeUpItem, staggerContainer, MaskedLine, SplitWords } from './motion/Reveal';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Projects.css';

interface Project {
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  field: string;
  sourceCode?: string;
  liveDemo?: string;
}

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const reducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const projects: Project[] = [
    {
      title: 'LegalMind — AI Legal Platform',
      description: 'AI-powered Egyptian legal contract analysis',
      fullDescription:
        'An end-to-end B2B LegalTech platform automating document audit and contract review using RAG and LLMs. Provides intelligent legal assistance and document analysis.',
      image: 'image.png',
      tags: ['React', 'Next.js', 'Node.js', 'AI', 'Fullstack'],
      field: 'Fullstack',
      sourceCode: 'https://github.com/Hager-Essam/legal_mind_auth_part.git',
      liveDemo: 'https://legal-mind-front.vercel.app/',
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform',
      fullDescription:
        'Complete e-commerce solution with payment integration and product management, built around a responsive storefront and a clean checkout flow.',
      image: 'ecommerce.png',
      tags: ['Angular', 'Bootstrap'],
      field: 'Fullstack',
      sourceCode: 'https://github.com/Hager-Essam/ECommerce_using_Angular.git',
      liveDemo: 'https://e-commerce-hnt8.vercel.app/home',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application',
      fullDescription:
        'Real-time collaborative task management tool with team features, notifications, and progress tracking.',
      image: 'taskManagementSystem.png',
      tags: ['Next.js', 'MongoDB', 'Javascript', 'NodeJS'],
      field: 'Fullstack',
      sourceCode: 'https://github.com/Hager-Essam/Task_Management_system.git',
      liveDemo: 'https://task-management-sys-one.vercel.app/',
    },
    {
      title: 'IronForge — Gym Management',
      description: 'Full-stack gym operations platform',
      fullDescription:
        'A full-stack Gym Management System designed to streamline gym operations, manage memberships, track subscriptions, and organize trainers and members through a centralized platform. Built with a focus on secure authentication, efficient database management, and scalable backend architecture.',
      image: 'gym.png',
      tags: ['React', 'NodeJs', 'Zod', 'Postgres', 'Jest'],
      field: 'Frontend',
      sourceCode: 'https://github.com/Hager-Essam/Gym_management_system-ClientSide-.git',
      liveDemo: 'https://gym-management-system-one-lilac.vercel.app/',
    },
    {
      title: 'Boneify — Bone Fracture Detection',
      description: 'Medical platform for early fracture detection',
      fullDescription:
        'An intelligent medical web application that connects patients with bone specialists and assists in early fracture detection using AI.',
      image: 'bones.png',
      tags: ['Angular', 'Bootstrap'],
      field: 'Frontend',
      sourceCode: 'https://github.com/Hager-Essam/GraduationProject.git',
      liveDemo: 'https://https-graduationproject.vercel.app/',
    },
  ];

  const selectedProject = selectedIndex === null ? null : projects[selectedIndex];

  const closeProject = () => setSelectedIndex(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProject();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [selectedIndex]);

  const openProject = (index: number) => setSelectedIndex(index);

  const handleCardKey = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject(index);
    }
  };

  return (
    <div className="projects container" ref={ref}>
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="section-heading">
          <motion.span className="eyebrow" variants={fadeUpItem}>
            <span className="eyebrow-index">03</span>
            Selected work
          </motion.span>
          <h2 className="section-title">
            <MaskedLine delay={0.08}>Featured Projects</MaskedLine>
          </h2>
        </div>

        <p className="projects-subtitle">
          <SplitWords
            text="A few products I have built end to end. Click any project for the full story."
            delay={0.12}
          />
        </p>

        <motion.div
          className="projects-carousel"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          <Swiper
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            spaceBetween={24}
            loop={true}
            speed={700}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            autoplay={false}
            modules={[Pagination, Navigation]}
            className="projects-swiper"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={project.title}>
                <motion.article
                  className="project-card-simple"
                  onClick={() => openProject(index)}
                  onKeyDown={(event) => handleCardKey(event, index)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open details for ${project.title}`}
                  whileHover={reducedMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                >
                  <div className="project-media">
                    <img
                      src={`/${project.image}`}
                      alt={`${project.title} interface preview`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <span className="project-scrim" aria-hidden="true" />
                  <span className="project-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="project-field">{project.field}</span>

                  <div className="project-overlay">
                    <div className="project-overlay-copy">
                      <span className="project-kicker">Case study</span>
                      <h3 className="project-title-overlay">{project.title}</h3>
                    </div>
                    <span className="project-open">
                      View project
                      <FaArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="swiper-navigation-wrapper">
            <button
              className="swiper-button-prev swiper-button-prev-custom"
              aria-label="Previous project"
            ></button>
            <div className="swiper-pagination swiper-pagination-custom"></div>
            <button
              className="swiper-button-next swiper-button-next-custom"
              aria-label="Next project"
            ></button>
          </div>
        </motion.div>
      </motion.div>

      {/* Project Detail Modal */}
      {createPortal(
        <AnimatePresence>
          {selectedProject && selectedIndex !== null && (
            <motion.div
              className="project-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeProject}
            >
              <motion.div
                ref={modalRef}
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={
                  reducedMotion ? false : { scale: 0.96, opacity: 0, y: 18 }
                }
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.97, opacity: 0, y: 10, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  ref={closeRef}
                  className="modal-close-btn"
                  onClick={closeProject}
                  aria-label="Close project details"
                >
                  <FaTimes />
                </button>

                <div className="modal-content">
                  <div className="modal-banner">
                    <motion.img
                      src={`/${selectedProject.image}`}
                      alt={`${selectedProject.title} interface preview`}
                      initial={reducedMotion ? false : { scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
                      decoding="async"
                    />
                    <span className="modal-banner-scrim" aria-hidden="true" />
                    <span className="modal-field-chip">{selectedProject.field}</span>
                    <span className="modal-index" aria-hidden="true">
                      {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(projects.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="modal-heading">
                    <h2 className="modal-title" id="project-modal-title">
                      {selectedProject.title}
                    </h2>
                    <p className="modal-summary">{selectedProject.description}</p>
                  </div>

                  <motion.div
                    className="modal-body"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer(0.06, 0.12)}
                  >
                    <motion.div className="modal-section" variants={fadeUpItem}>
                      <h3 className="modal-section-title">TECHNOLOGIES</h3>
                      <div className="modal-tags">
                        {selectedProject.tags.map((tag) => (
                          <span key={tag} className="modal-tag">
                            {tag.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div className="modal-section" variants={fadeUpItem}>
                      <h3 className="modal-section-title">About the Project</h3>
                      <p className="modal-about">{selectedProject.fullDescription}</p>
                    </motion.div>

                    <motion.div className="modal-buttons" variants={fadeUpItem}>
                      {selectedProject.sourceCode && (
                        <motion.a
                          href={selectedProject.sourceCode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="modal-btn modal-btn-secondary"
                          whileHover={reducedMotion ? undefined : { y: -2 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                        >
                          <FaGithub aria-hidden="true" /> Source Code
                        </motion.a>
                      )}
                      {selectedProject.liveDemo && (
                        <motion.a
                          href={selectedProject.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="modal-btn modal-btn-primary"
                          whileHover={reducedMotion ? undefined : { y: -2 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                        >
                          <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                        </motion.a>
                      )}
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default Projects;
