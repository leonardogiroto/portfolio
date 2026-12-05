import clsx from 'clsx';
import styles from './SkillListItem.module.css';
import { skillPanelId, skillTabId } from '../../skillIds';

type SkillListItemProps = {
  isSelected: boolean;
  title: string;
  iconSrc: string;
  onSkillClick: () => void;
};

export const SkillListItem = (props: SkillListItemProps) => {
  const { isSelected, title, iconSrc, onSkillClick } = props;

  // A tab of the skill group's tablist: only the selected tab is in the Tab
  // order, the arrow keys move between them (see onSkillTabsKeyDown). Its
  // name comes from title, which also keeps the tooltip on hover.
  //
  // Both icon states are in the page from the start and CSS shows the right
  // one, so switching skills never waits on an image download.
  // fetchPriority="low" keeps them from competing with the first paint (and
  // from being preloaded).
  return (
    <li role="presentation" className={clsx(isSelected && styles['skills__listItem--selected'])}>
      <button
        type="button"
        role="tab"
        className={styles.skills__listItemTab}
        id={skillTabId(title)}
        aria-selected={isSelected}
        aria-controls={skillPanelId(title)}
        tabIndex={isSelected ? 0 : -1}
        onClick={onSkillClick}
        title={title}
      >
        <img
          src={`${iconSrc}.svg`}
          className={clsx('iconShadow', styles.skills__listItemIdleIcon)}
          fetchPriority="low"
          alt=""
          width="80"
          height="80"
        />
        <img
          src={`${iconSrc}.png`}
          className={clsx('iconShadow', styles.skills__listItemSelectedIcon)}
          fetchPriority="low"
          alt=""
          width="80"
          height="80"
        />
      </button>
    </li>
  );
};
