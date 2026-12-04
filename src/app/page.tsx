import styles from './page.module.css';
import { Introduction } from '@/sections/introduction/Introduction';
import { FindMe } from '@/sections/find-me/FindMe';
import { Lore } from '@/sections/lore/Lore';
import { Guilds } from '@/sections/guilds/Guilds';
import { Header } from '@/sections/header/Header';
import { Achievements } from '@/sections/achievements/Achievements';
import { SkillSet } from '@/sections/skillset/SkillSet';
import { Quests } from '@/sections/quests/Quests';

export default function Home() {
  return (
    <>
      <Header />

      <main className={styles.main}>
        <Introduction />

        <SkillSet />

        <div style={{ marginTop: '60px' }} />

        <Lore />

        <div style={{ marginTop: '60px' }} />

        <Quests />

        <div className="divider" />

        <Achievements />

        <div className="divider" />

        <Guilds />

        <div className="divider" />

        <FindMe />
      </main>
    </>
  )
}
