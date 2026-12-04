import clsx from 'clsx';
import styles from './LoreTimeline.module.css';

export const LoreTimeline = () => {
  return (
    // Decorative: the years aren't tied to the roles next to them
    <div className={styles.timeline} aria-hidden="true">
      <ol className={styles.timeline__years}>
        <li>2026</li>
        <li>2025</li>
        <li>2024</li>
        <li>2023</li>
        <li>2022</li>
        <li>2021</li>
        <li>2020</li>
        <li>2019</li>
        <li>2018</li>
        <li>2017</li>
        <li>2016</li>
        <li>2015</li>
        <li>2014</li>
        <li>2013</li>
      </ol>

      <div className={styles.timeline__line}>
        <div className={clsx(styles.timeline__dot, styles.timeline__firstDot)} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
        <div className={styles.timeline__dot} ></div>
      </div>
    </div>
  );
};
