
import styles from './Introduction.module.css';
import clsx from 'clsx';

export const Introduction = () => {
  return (
    <section id="Introduction" aria-labelledby="introduction-heading" className={styles.introduction}>
      <div className={clsx(styles.introduction__scrollBorder, styles.introduction__topScroll)} />

      <div className={clsx("container", styles.introduction__content)}>
        {/* The hidden label tells screen reader users what the section is
            about, like the visible labels of the other sections do */}
        <h2 id="introduction-heading" className={styles.introduction__title}>
          Once upon a time...<span className="visuallyHidden"> About me</span>
        </h2>

        <div className={styles.introduction__text}>
          <p>We all have a hero inside of us and stories about the paths we have chosen and what we have learned from them.</p>
          <p>Our hero was born in the lands of Rio de Janeiro, where he began his journey for knowledge under great masters. Always searching for new quests, life led him to a new land for him to explore: São Paulo. He has always dreamt big.</p>
          <p>No job is too big or too hard for him, no matter what lies ahead. He is always thirsty for knowledge and is a very quick learner. Passionate about his craft, he learns from others and shares what he knows, for even the wisest sage still has something to learn.</p>
          <p>But there is one foe he cannot stand: the status quo. So he keeps seeking new adventures, be it new projects, learning new skills or going faraway places. Once he sets his mind on something, he sees it through to the end; some would say stubborn, others persistent... Maybe both?</p>
        </div>

        <img
          className={styles.introduction__image}
          // Largest Contentful Paint element: fetch it ahead of other images.
          fetchPriority="high"
          alt="Leo as a druid, wearing a blue robe and a red cape. He is holding a blue spellbook in his right hand and invoking an elemental spell on his left hand. A white cat - his familiar - is next to him."
          src="/assets/images/ColoredCharacterWithGlasses.png"
          height="400"
          width="283"
        />
      </div>

      <div className={clsx(styles.introduction__scrollBorder, styles.introduction__bottomScroll)} />
    </section>
  );
};
