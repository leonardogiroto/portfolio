import styles from './Education.module.css';

export const Education = () => {
  return (
    <div id="Education" className={styles.education}>
      {/* The badges make the topic obvious on screen; screen readers get the heading */}
      <h3 className="visuallyHidden">Languages</h3>

      <ul role="list" className={styles.education__dialects}>
        <li className={styles.education__dialect}>
          <span className={styles.education__dialectAbbreviation} aria-hidden="true">
            PT
          </span>
          <p>Portuguese</p>
          <p>NATIVE</p>
        </li>

        <li className={styles.education__dialect}>
          <span className={styles.education__dialectAbbreviation} aria-hidden="true">
            EN
          </span>
          <p>English</p>
          <p>FLUENT - C2</p>
        </li>

        <li className={styles.education__dialect}>
          <span className={styles.education__dialectAbbreviation} aria-hidden="true">
            ES
          </span>
          <p>Spanish</p>
          <p>VANTAGE - B2</p>
        </li>
      </ul>

      <div className={styles.education__university}>
        <h3>Computer Engineering</h3>
        <p>
          PUC-RJ (Pontifícia Universidade Católica - RJ)<br />
          <span>january 2012 - july 2017</span>
        </p>
        <p className={styles.education__degree}>
          Bachelor degree in Computer Engineering<br />
          Minor in Entrepreneurship<br />
          <i>Scholarship obtained from entrance exam</i>
        </p>
      </div>
    </div>
  );
}
