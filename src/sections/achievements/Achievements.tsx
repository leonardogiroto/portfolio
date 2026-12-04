import clsx from 'clsx';
import styles from './Achievements.module.css';
import { Education } from '../education/Education';

export const Achievements = () => {
  return (
    <section id="Achievements" aria-labelledby="achievements-heading" className={clsx(styles.achievements, "container")}>
      <h2 id="achievements-heading" className="sectionTitle">
        <img fetchPriority="low" src="/assets/icons/trophy.png" className="icon" alt="" width="50" height="50" />
        Achievements
      </h2>

      <p className={styles.achievements__intro}>
        Achievements unlocked along our hero&apos;s journey.
      </p>

      <Education />

      <h3>Volunteer Work</h3>

      <dl className={styles.achievements__list}>
        <dt>Engineering Mentoring | July 2019 - Present</dt>
        <dd>
          Mentoring underprivileged folks who desire to learn and/or have a career in Software Engineering, including helping them prepare for technical interviews.
        </dd>

        <dt>Laboratoria  | August 2020 - October 2021</dt>
        <dd>
          Interview simulation for women graduating in the bootcamp.
          Hosting a Frontend interview simulation and providing accurate feedback for them, helping them reach their first job opportunity.
        </dd>

        <dt>NGO Ação Animal | January 2017 - September 2018</dt>
        <dd>
          Animal protection NGO volunteer, helping with development of landing pages for Marketing Campaigns, as well as execution of those campaigns and general help in adoption campaigns and taking care of the shelter.
        </dd>
      </dl>
    </section>
  );
};
