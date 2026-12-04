import styles from './SkillSetIntro.module.css';

export const SkilLSetIntro = () => {
  return (
    <div className={styles.skills__intro}>
      <p>
        Our hero is a versatile software sage, combining knowledge he has learned throughout his journey;
        <br className="hideSm" />
        &nbsp;and one of his greatest strengths is the ability to rapidly learn any new skills needed.
      </p>
    </div>
  );
};
