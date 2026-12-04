import clsx from 'clsx';
import styles from './SkillDescription.module.css';
import { PropsWithChildren } from 'react';
import { skillPanelId, skillTabId } from '../../skillIds';

type SkillDescriptionProps = {
  isSelected: boolean;
  iconSrc: string;
  title: string;
};

// The tab panel of a skill. Unselected panels are hidden with CSS
// (display: none or visibility: hidden), which also hides them from
// screen readers.
export const SkillDescription = (props: PropsWithChildren<SkillDescriptionProps>) => {
  const { isSelected, iconSrc, title, children } = props;

  return (
    <div
      role="tabpanel"
      id={skillPanelId(title)}
      aria-labelledby={skillTabId(title)}
      className={clsx(styles.skills_descriptionContent, isSelected && styles.skills_descriptionHidden)}
    >
      <h4>
        <img fetchPriority="low" src={iconSrc} className="icon" alt="" width="50" height="50" />
        {title}
      </h4>
      {children}
    </div>
  );
};
