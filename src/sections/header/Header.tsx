import styles from './Header.module.css';

export const Header = () => {
  return (
    <header className={styles.cta}>
      <h1>
        Leonardo&nbsp;
        <br className="showSm" />
        Giroto
      </h1>
      <p>an ambitious hero whose goal is to change the world, for everyone</p>
      <img alt="" src="/assets/images/TopDivider.png" width="100%" height="auto" />
    </header>
  );
};
