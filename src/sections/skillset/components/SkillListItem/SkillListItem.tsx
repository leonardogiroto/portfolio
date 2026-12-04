import clsx from 'clsx';
import styles from './SkillListItem.module.css';

type SkillListItemProps = {
  ariaControls: string;
  isSelected: boolean;
  title: string;
  iconSrc: string;
  onSkillClick: () => void;
};

export const SkillListItem = (props: SkillListItemProps) => {
  const { ariaControls, isSelected, title, iconSrc, onSkillClick } = props;

  // Both states are in the page from the start and CSS shows the right one, so
  // switching skills never waits on an image download. fetchPriority="low"
  // keeps them from competing with the first paint (and from being preloaded).
  return (
    <li className={clsx(isSelected && styles['skills__listItem--selected'])}>
      <button
        aria-controls={ariaControls}
        aria-expanded={isSelected}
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
