import clsx from "clsx";
import styles from './LoreExperience.module.css';
import { PropsWithChildren } from "react";

type LoreExperienceProps = {
  className?: string;
  title: string;
};

// A company and its roles: each role is an h4 (title | dates) followed by its
// description, so screen reader users can jump from role to role.
export const LoreExperience = (props: PropsWithChildren<LoreExperienceProps>) => {
  const { className = '', title, children } = props;

  return (
    <div className={clsx(styles.position, className)}>
      <h3 className={styles.position__title}>{title}</h3>

      <div className={styles.position__text}>
        {children}
      </div>
    </div>
  );
};
