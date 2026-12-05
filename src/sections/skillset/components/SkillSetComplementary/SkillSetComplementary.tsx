import styles from './SkillSetComplementary.module.css';

export const SkillSetComplementary = () => {
  return (
    <>
      <h3>Complementary Roles</h3>

      <ul role="list" className={styles.skills_complementaryList}>
        <li>Requirements Engineering</li>
        <li>Tech Lead Engineer</li>
        <li>Agile & Scrum</li>
        <li>RFCs & Tech Design Docs</li>
        <li>Mentoring</li>
        <li>Observability</li>
      </ul>
    </>
  )
};
