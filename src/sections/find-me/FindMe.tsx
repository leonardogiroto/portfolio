import clsx from 'clsx';
import styles from './FindMe.module.css';

export const FindMe = () => {
  return (
    <section id="FindMe" aria-labelledby="find-me-heading" className={clsx('container', styles.findMe)}>
      <h2 id="find-me-heading" className="sectionTitle">
        <img fetchPriority="low" className="icon" src="/assets/icons/letter.png" alt="" width="50" height="50" />
        How to Find Me
      </h2>

      <div className={styles.findMe__content}>
        <img
          className={styles.findMe__profilePicture}
          alt="Leo selfie, smiling next to a waterfall, surrounded by rocks, flowers and a clear sky"
          src="/assets/images/ProfilePicture.jpg"
          fetchPriority="low"
          width="180"
          height="180"
        />

        <div className={styles.findMe__text}>
          <p>
            <span className={styles.findMe__highlight}>Leonardo Soares Giroto</span><br />
            São Paulo, SP - Brasil (GMT -3)
          </p>

          <p>
            My email is{' '}
            <a className={styles.findMe__highlight} href="mailto:leonardo.giroto@gmail.com">
              leonardo.giroto@gmail.com
            </a> &<br />
            you can also find me on&nbsp;
            <a
              className={styles.findMe__highlight}
              href="https://www.linkedin.com/in/leonardo-giroto/"
              target="_blank"
            >
              LinkedIn
            </a>.
          </p>

          <p>
            Feel free to talk to me,<br />
            I promise I won&apos;t jinx you!
          </p>
        </div>
      </div>
    </section>
  );
};
