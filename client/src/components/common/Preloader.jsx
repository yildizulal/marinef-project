import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import styles from "./Preloader.module.css";

const INTRO_STORAGE_KEY = "marinef-intro-shown";
const INTRO_DURATION = 2200;

function getInitialVisibility() {
  return sessionStorage.getItem(INTRO_STORAGE_KEY) !== "true";
}

function Preloader({ logoSrc = "" }) {
  const [isVisible, setIsVisible] = useState(getInitialVisibility);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
      setIsVisible(false);
    }, INTRO_DURATION);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.6 }}
          role="status"
          aria-label="Site yükleniyor"
        >
          <motion.div
            className={styles.content}
            initial={
              prefersReducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 16,
                    scale: 0.96,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {logoSrc ? (
              <img
                className={styles.logo}
                src={logoSrc}
                alt="MARINEF"
              />
            ) : (
              <span className={styles.wordmark}>MARINEF</span>
            )}

            <span className={styles.tagline}>
              Medical · Wellness · Marine
            </span>

            <div className={styles.progressTrack} aria-hidden="true">
              <motion.span
                className={styles.progressBar}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.8,
                  delay: prefersReducedMotion ? 0 : 0.2,
                  ease: [0.65, 0, 0.35, 1],
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;