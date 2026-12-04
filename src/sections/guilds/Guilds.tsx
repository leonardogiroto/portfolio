import styles from './Guilds.module.css';

export const Guilds = () => {
  return (
    <section id="Guilds" aria-labelledby="guilds-heading" className="container">
      <h2 id="guilds-heading" className="sectionTitle">
        <img fetchPriority="low" src="/assets/icons/guilds.png" className="icon" alt="" width="50" height="50" />
        Guilds
      </h2>

      <p className={styles.guilds__intro}>
        Some of the causes in our hero&apos;s life during his journey.
      </p>

      <ul role="list" className={styles.guilds__list}>
        <li className={styles.guilds__listItem}>
          <img fetchPriority="low" src="/assets/icons/war.png" className="icon" alt="" width="50" height="50" />
          <p>Gamer</p>
        </li>

        <li className={styles.guilds__listItem}>
          <img fetchPriority="low" src="/assets/icons/map.png" className="icon" alt="" width="50" height="50" />
          <p>Traveller</p>
        </li>

        <li className={styles.guilds__listItem}>
          <img fetchPriority="low" src="/assets/icons/lgbt_flag.png" className="icon" alt="" width="50" height="50" />
          <p>LGBT+ Pride</p>
        </li>

        <li className={styles.guilds__listItem}>
          <img fetchPriority="low" src="/assets/icons/plus.png" className="icon" alt="" width="50" height="50" />
          <p>Animal Protection</p>
        </li>

        <li className={styles.guilds__listItem}>
          <img fetchPriority="low" src="/assets/icons/leaf.png" className="icon" alt="" width="50" height="50" />
          <p>Nature Lover</p>
        </li>

        <li className={styles.guilds__listItem}>
          <img fetchPriority="low" src="/assets/icons/feathers.png" className="icon" alt="" width="50" height="50" />
          <p>Hobbyist Cosplay</p>
        </li>
      </ul>
    </section>
  );
};
