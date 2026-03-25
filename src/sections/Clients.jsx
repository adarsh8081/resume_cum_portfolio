import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import useProfileStore from '../store/profileStore';
import styles from './Clients.module.css';

const MotionDiv = motion.div;
const MotionP = motion.p;

export default function Clients() {
  const { profile } = useProfileStore();
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className={`sec sec-dark ${styles.clients}`} ref={ref}>
      <div className={`topo-bg topo-bg-light ${styles.topo}`} />
      
      <div className={styles.inner}>
        <MotionP
          className={styles.lbl}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          Partners &amp; Collaborators
        </MotionP>
        
        <div className={styles.grid}>
          {profile.clients.map((client, i) => (
            <MotionDiv
              key={client.name}
              className={styles.item}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <span className={styles.name}>{client.name}</span>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
