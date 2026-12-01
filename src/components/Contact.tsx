import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { fadeUpItem, staggerContainer, MaskedLine } from './motion/Reveal';
import './Contact.css';

const CONTACT_EMAIL = 'hageressam23720@gmail.com';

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
