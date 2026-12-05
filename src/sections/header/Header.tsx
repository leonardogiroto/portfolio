import styles from './Header.module.css';

export const Header = () => {
  return (
    <header className={styles.cta}>
      <h1>
        Leonardo&nbsp;
        <br className="showSm" />
        Giroto<span className="visuallyHidden">,</span>{' '}
        <span className={styles.cta__role}>Staff Software Engineer &amp;&nbsp;Tech&nbsp;Lead</span>
      </h1>
      <p>an ambitious hero whose goal is to change the world, for everyone</p>
      <img alt="" src="/assets/images/TopDivider.png" width="1331" height="18" />
    </header>
  );
};
