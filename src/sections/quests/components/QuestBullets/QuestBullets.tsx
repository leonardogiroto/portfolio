import styles from './QuestBullets.module.css';
import { PropsWithChildren } from 'react';

// Left-aligned bullet list for quest dialogs, whose text is otherwise centered.
export const QuestBullets = ({ children }: PropsWithChildren) => {
  return <ul className={styles.questBullets}>{children}</ul>;
};
