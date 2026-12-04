import styles from './Education.module.css';

export const Education = () => {
  return (
    <div id="Education" className={styles.education}>
      <div className={styles.education__dialects}>
        <div className={styles.education__dialect}>
          <span className={styles.education__dialectAbbreviation}>
            PT
          </span>
          <p>Portuguese</p>
          <p>NATIVE</p>
        </div>

        <div className={styles.education__dialect}>
          <span className={styles.education__dialectAbbreviation}>
            EN
          </span>
          <p>English</p>
          <p>FLUENT - C2</p>
        </div>

        <div className={styles.education__dialect}>
          <span className={styles.education__dialectAbbreviation}>
            ES
          </span>
          <p>Spanish</p>
          <p>VANTAGE - B2</p>
        </div>
      </div>

      <div className={styles.education__university}>
        <h4>Computer Engineering</h4>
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
