import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaArrowRight,
  FaRegCopy,
  FaCheck,
  FaRegPaperPlane,
} from 'react-icons/fa';
import { fadeUpItem, staggerContainer, MaskedLine } from './motion/Reveal';
import './Contact.css';

const CONTACT_EMAIL = 'hageressam23720@gmail.com';

const TERMINAL_LINES = [
  { kind: 'prompt', text: 'whoami' },
  { kind: 'output', text: 'Hager Essam · Software Engineer & Full-Stack Developer' },
  { kind: 'prompt', text: 'cat availability.txt' },
  { kind: 'output', text: 'Open to full-stack roles, freelance work, and collaborations.' },
  { kind: 'output', text: 'Based in Giza, Egypt · replies within 24 hours.' },
  { kind: 'prompt', text: 'echo $EMAIL' },
  { kind: 'output', text: CONTACT_EMAIL, strong: true },
] as const;

const TOTAL_CHARS = TERMINAL_LINES.reduce((sum, line) => sum + line.text.length, 0);

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const terminalRef = useRef<HTMLDivElement>(null);
  const terminalInView = useInView(terminalRef, { once: true, amount: 0.3 });
  const [typedChars, setTypedChars] = useState(0);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  // Typewriter for the contact terminal. Runs once it scrolls into view and
  // falls back to the finished text so the screen can never stay blank.
  useEffect(() => {
    if (reducedMotion) {
      setTypedChars(TOTAL_CHARS);
      return;
    }

    const fallback = window.setTimeout(
      () => setTypedChars((current) => Math.max(current, TOTAL_CHARS)),
      8000,
    );

    if (!terminalInView) {
      return () => window.clearTimeout(fallback);
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current = Math.min(TOTAL_CHARS, current + 2);
      setTypedChars(current);
      if (current >= TOTAL_CHARS) window.clearInterval(timer);
    }, 22);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(fallback);
    };
  }, [terminalInView, reducedMotion]);

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState('copied');
    } catch {
      const helper = document.createElement('textarea');
      helper.value = CONTACT_EMAIL;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(helper);
      setCopyState(ok ? 'copied' : 'error');
    }
  };

  const jumpToForm = () => {
    const input = document.getElementById('name') as HTMLInputElement | null;
    input?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
    window.setTimeout(
      () => input?.focus({ preventScroll: true }),
      reducedMotion ? 0 : 450,
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const subject = formData.subject.trim() || `Portfolio inquiry from ${formData.name}`;
    const body = `${formData.message}\n\n— ${formData.name}\n${formData.email}`;
    const url =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(CONTACT_EMAIL)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('Gmail opened in a new tab — your message is ready to send.');
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
    if (status) setStatus('');
  };

  const contactMethods = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: CONTACT_EMAIL,
      display: CONTACT_EMAIL,
      link: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=Portfolio%20Inquiry`,
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      value: '+201020847912',
      display: '+20 102 084 7912',
      link: 'tel:+201020847912',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      value: 'AlGiza, Egypt',
      display: 'AlGiza, Egypt',
      link: 'https://www.google.com/maps/search/?api=1&query=Giza%2C%20Egypt',
    },
    {
      icon: <FaLinkedin />,
      title: 'LinkedIn',
      value: 'https://www.linkedin.com/in/hager-essam-he/',
      display: 'linkedin.com/in/hager-essam-he',
      link: 'https://www.linkedin.com/in/hager-essam-he/',
    },
  ];

  let consumed = 0;
  const terminalRows = TERMINAL_LINES.map((line, index) => {
    const start = consumed;
    consumed += line.text.length;
    const visible = Math.max(0, Math.min(line.text.length, typedChars - start));
    return { line, index, visible };
  }).filter((row) => row.visible > 0);

  const typingIndex =
    terminalRows.find((row) => row.visible < row.line.text.length)?.index ?? -1;
  const terminalComplete = typedChars >= TOTAL_CHARS;

  return (
    <div className="contact container" ref={ref}>
      <motion.div
        variants={staggerContainer(0.09)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="section-heading">
          <motion.span className="eyebrow" variants={fadeUpItem}>
            <span className="eyebrow-index">05</span>
            Contact
          </motion.span>
          <h2 className="section-title">
            <MaskedLine delay={0.08}>Get In Touch</MaskedLine>
          </h2>
        </div>

        <div className="contact-content">
          <motion.div className="contact-intro" variants={fadeUpItem}>
            <h3 className="contact-cta">
              Have a project in mind?
              <br />
              <span>Let&rsquo;s build it together.</span>
            </h3>
            <p>
              I&rsquo;m always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, feel free to reach out.
            </p>
          </motion.div>

          <motion.div
            className="contact-terminal"
            variants={fadeUpItem}
            role="region"
            aria-label="Contact terminal"
          >
            <span className="terminal-glow" aria-hidden="true" />
            <div className="terminal-screen" ref={terminalRef}>
              <div className="terminal-bar" aria-hidden="true">
                <span className="terminal-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="terminal-path">hager@portfolio: ~/contact</span>
                <span className="terminal-live">
                  <i />
                  online
                </span>
              </div>

              <div className="terminal-body" aria-hidden="true">
                {terminalRows.map(({ line, index, visible }) => (
                  <p
                    key={index}
                    className={`terminal-line terminal-line-${line.kind}${
                      'strong' in line && line.strong ? ' is-strong' : ''
                    }`}
                  >
                    {line.kind === 'prompt' && (
                      <span className="terminal-prompt">➜ ~</span>
                    )}
                    <span className="terminal-text">{line.text.slice(0, visible)}</span>
                    {typingIndex === index && <span className="terminal-caret" />}
                  </p>
                ))}
                {terminalComplete && (
                  <p className="terminal-line terminal-line-prompt">
                    <span className="terminal-prompt">➜ ~</span>
                    <span className="terminal-caret" />
                  </p>
                )}
              </div>

              <div className="terminal-actions">
                <button
                  type="button"
                  className={`terminal-action terminal-action-primary${
                    copyState === 'copied' ? ' is-copied' : ''
                  }`}
                  onClick={copyEmail}
                >
                  {copyState === 'copied' ? (
                    <FaCheck aria-hidden="true" />
                  ) : (
                    <FaRegCopy aria-hidden="true" />
                  )}
                  {copyState === 'copied'
                    ? 'Copied!'
                    : copyState === 'error'
                      ? 'Copy failed'
                      : 'Copy email'}
                </button>
                <button type="button" className="terminal-action" onClick={jumpToForm}>
                  <FaRegPaperPlane aria-hidden="true" />
                  Start a message
                </button>
                <span className="sr-only" aria-live="polite">
                  {copyState === 'copied' ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </div>
            <p className="sr-only">
              Terminal: Hager Essam, Software Engineer and Full-Stack Developer. Open to
              full-stack roles, freelance work, and collaborations. Based in Giza, Egypt,
              replies within 24 hours. Email {CONTACT_EMAIL}.
            </p>
          </motion.div>

          <motion.div className="contact-methods" variants={staggerContainer(0.07, 0.08)}>
            {contactMethods.map((method) => (
              <motion.a
                key={method.title}
                href={method.link}
                className="contact-method"
                title={method.value}
                variants={fadeUpItem}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                target={method.link.startsWith('http') ? '_blank' : undefined}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <div className="method-icon">{method.icon}</div>
                <div className="method-body">
                  <h3 className="method-title">{method.title}</h3>
                  <p className="method-value">{method.display}</p>
                </div>
                <span className="method-arrow" aria-hidden="true">
                  <FaArrowRight />
                </span>
              </motion.a>
            ))}
          </motion.div>

          <motion.form className="contact-form" onSubmit={handleSubmit} variants={fadeUpItem}>
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder=" "
                autoComplete="name"
              />
              <label htmlFor="name">Your Name</label>
            </div>

            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder=" "
                autoComplete="email"
              />
              <label htmlFor="email">Your Email</label>
            </div>

            <div className="form-group">
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder=" "
              />
              <label htmlFor="subject">Subject</label>
            </div>

            <div className="form-group">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder=" "
              ></textarea>
              <label htmlFor="message">Message</label>
            </div>

            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={reducedMotion ? undefined : { y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.99 }}
            >
              <span>Send Message</span>
              <FaArrowRight aria-hidden="true" />
            </motion.button>

            <p className="form-note">
              This opens Gmail with your message ready to send.
            </p>

            <p className="form-status" role="status" aria-live="polite">
              {status}
            </p>
          </motion.form>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
