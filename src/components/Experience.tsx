import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Keyboard } from 'swiper/modules';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBriefcase,
  FaGraduationCap,
  FaLaptopCode,
  FaTrophy,
  FaUniversity,
} from 'react-icons/fa';
import { EASE_OUT_EXPO, fadeUpItem, staggerContainer, MaskedLine, SplitWords } from './motion/Reveal';
import 'swiper/css';
import './Experience.css';

type SliderApi = {
  slideNext: () => void;
  slidePrev: () => void;
  slideTo: (index: number, speed?: number) => void;
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const reducedMotion = useReducedMotion();
  const [swiperApi, setSwiperApi] = useState<SliderApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const entries = [
    {
      type: 'Training',
      icon: <FaLaptopCode />,
      period: '9 Months',
      title: 'Professional Training Program',
      institution: 'Information Technology Institute (ITI)',
      description:
        'Completed an intensive professional training program focused on software development, building practical applications, modern development practices, and working on real-world projects.',
      focus: ['Full Stack Development', 'Web Development', 'Generative AI'],
      achievement: '',
      accent: 'violet',
    },
    {
      type: 'Training',
      icon: <FaTrophy />,
      period: '6 Months',
      title: 'Full Stack Development Program',
      institution: 'Digital Egypt Pioneers Initiative (DEPI)',
      description:
        'Completed an intensive Full Stack Development program involving practical projects and collaborative development.',
      focus: ['Frontend Development', 'Backend Development', 'Database Management', 'Team Projects'],
      achievement: '1st Place with the team',
      accent: 'magenta',
    },
    {
      type: 'Degree',
      icon: <FaUniversity />,
      period: 'Bachelor',
      title: 'Bachelor of Computer Science',
      institution: 'Faculty of Computers & Information · Minia University',
      description:
        "Earned a Bachelor's degree in Computer Science, developing a strong foundation in programming, algorithms, data structures, databases, object-oriented programming, and software engineering.",
      focus: ['Computer Science', 'OOP', 'Data Structures', 'Algorithms', 'Database Systems'],
      achievement: '',
      accent: 'indigo',
    },
  ];

  const progress = entries.length > 1 ? activeIndex / (entries.length - 1) : 0;

  return (
    <div className="experience container" ref={ref}>
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="section-heading">
          <motion.span className="eyebrow" variants={fadeUpItem}>
            <span className="eyebrow-index">04</span>
            Background
          </motion.span>
          <h2 className="section-title">
            <MaskedLine delay={0.08}>Education &amp; Experience</MaskedLine>
          </h2>
        </div>

        <p className="experience-subtitle">
          <SplitWords
            text="Training programs and academic milestones that shaped how I build software. Drag the cards, swipe, or use the arrows to explore."
            delay={0.12}
          />
        </p>

        <motion.div className="experience-slider" variants={fadeUpItem}>
          <Swiper
            modules={[Autoplay, Keyboard]}
            slidesPerView={1}
            spaceBetween={24}
            centeredSlides={true}
            rewind={true}
            grabCursor={true}
            speed={650}
            keyboard={{ enabled: true }}
            autoplay={
              reducedMotion
                ? false
                : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }
            }
            onSwiper={(swiper) => setSwiperApi(swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="experience-swiper"
          >
            {entries.map((entry, index) => (
              <SwiperSlide key={entry.title}>
                <article className={`edu-card accent-${entry.accent}`}>
                  <div className="edu-card-top">
                    <div className="edu-card-icon">{entry.icon}</div>
                    <span className="edu-card-badge">
                      {entry.type === 'Degree' ? <FaGraduationCap /> : <FaBriefcase />}
                      {entry.type}
                    </span>
                  </div>

                  <span className="edu-card-period">
                    <span className="edu-card-period-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {entry.period}
                  </span>

                  <h3 className="edu-card-title">{entry.title}</h3>
                  <h4 className="edu-card-institution">{entry.institution}</h4>

                  <p className="edu-card-description">{entry.description}</p>

                  {entry.achievement && (
                    <div className="edu-card-achievement">
                      <FaTrophy />
                      <span>{entry.achievement}</span>
                    </div>
                  )}

                  <div className="edu-card-focus">
                    <span className="edu-card-focus-label">Focus</span>
                    <div className="edu-card-tags">
                      {entry.focus.map((item) => (
                        <span key={item} className="edu-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="experience-controls">
            <div
              className="experience-timeline"
              role="tablist"
              aria-label="Education and experience entries"
            >
              <div className="timeline-track" aria-hidden="true">
                <motion.span
                  className="timeline-fill"
                  initial={false}
                  animate={{ scaleX: progress }}
                  transition={{ duration: reducedMotion ? 0 : 0.5, ease: EASE_OUT_EXPO }}
                />
              </div>

              <div className="timeline-nodes">
                {entries.map((entry, index) => (
                  <button
                    key={entry.title}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Go to ${entry.title}`}
                    className={`timeline-node ${index === activeIndex ? 'active' : ''} ${
                      index < activeIndex ? 'passed' : ''
                    }`}
                    onClick={() => swiperApi?.slideTo(index)}
                  >
                    <span className="timeline-node-dot" aria-hidden="true" />
                    <span className="timeline-node-label">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="slider-arrows">
              <button
                type="button"
                className="slider-arrow"
                onClick={() => swiperApi?.slidePrev()}
                aria-label="Previous education entry"
              >
                <FaArrowLeft />
              </button>
              <button
                type="button"
                className="slider-arrow"
                onClick={() => swiperApi?.slideNext()}
                aria-label="Next education entry"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Experience;
