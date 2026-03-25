import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import useProfileStore from '../store/profileStore';
import styles from './Certifications.module.css';

const MotionDiv = motion.div;

export default function Certifications() {
  const { profile } = useProfileStore();
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="certifications" className={`sec sec-sand ${styles.certs}`} ref={ref}>
      <div className="topo-bg" />

      <div className={styles.inner}>
        <div className={styles.header}>
          <div className="sh-kicker">Credentials</div>
          <h2 className={`sh-title ${styles.title}`}>
            Certifications &amp; <em>Badges</em>
          </h2>
        </div>

        <MotionDiv
          className={styles.grid}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {profile.certifications.map((cert, i) => (
            <MotionDiv
              key={cert.id}
              className={`${styles.card} notched notched-lg`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.top}>
                <span className={styles.icon}>{cert.logo}</span>
                <span className={styles.from}>{cert.from}</span>
              </div>
              <h3 className={styles.name}>{cert.name}</h3>
              <p className={styles.desc}>{cert.desc}</p>
            </MotionDiv>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
