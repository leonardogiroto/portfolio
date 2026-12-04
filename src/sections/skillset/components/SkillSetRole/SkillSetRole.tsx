import styles from './SkillSetRole.module.css';
import { PropsWithChildren } from "react";

type SkillSetRoleProps = {
  id?: string;
  title: string;
};

export const SkillSetRole = (props: PropsWithChildren<SkillSetRoleProps>) => {
  const { id, title, children } = props;

  return (
    <>
      <h3 id={id}>{title}</h3>

      <p className={styles.skills__roleIntro}>
        {children}
      </p>
    </>
  );
};
