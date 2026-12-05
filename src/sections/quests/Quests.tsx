'use client';

import clsx from "clsx";
import styles from './Quests.module.css';
import * as Dialog from "@radix-ui/react-dialog";
import { PortfolioQuest } from "./projects/PortfolioQuest";
import { useRef, useState } from "react";
import { ProseekQuest } from "./projects/ProseekQuest";
import { ClubPetQuest } from "./projects/ClubPetQuest";
import { EndoviewQuest } from "./projects/EndoviewQuest";
import { LSWorksQuest } from "./projects/LSWorksQuest";
import { YouBurgerQuest } from "./projects/YouBurgerQuest";
import { QualicorpQuest } from "./projects/QualicorpQuest";
import { MicrofrontendsQuest } from "./projects/MicrofrontendsQuest";
import { CopanPlatformQuest } from "./projects/CopanPlatformQuest";
import { InterviewRevampQuest } from "./projects/InterviewRevampQuest";
import { LoftMarketplaceQuest } from "./projects/LoftMarketplace";
import { GoToMarketQuest } from "./projects/GoToMarketQuest";
import { AIKnowledgeBaseQuest } from "./projects/AIKnowledgeBaseQuest";
import { DigitalHealthAppQuest } from "./projects/DigitalHealthAppQuest";
import { HavenQuest } from "./projects/HavenQuest";
import { CaringModernizationQuest } from "./projects/CaringModernizationQuest";

enum QUESTS {
  PORTFOLIO = 'Portfolio (2026)',
  GO_TO_MARKET = 'Go-to-Market Engine (2026)',
  AI_KNOWLEDGE_BASE = 'AI Knowledge Base (2026)',
  DIGITAL_HEALTH_APP = 'Digital Health App (2026)',
  HAVEN = 'Haven: AI Spec Generator (2025)',
  CARING_MODERNIZATION = 'Caring.com Modernization (2024)',
  MICROFRONTENDS = 'Microfrontends: Legacy Projects (2023)',
  COPAN_PLATFORM = 'Copan Platform (2023)',
  INTERVIEW_REVAMP = 'Interviews Revamp (2022)',
  LOFT_MARKETPLACE = 'Loft Marketplace (2021)',
  PROSEEK = 'ProSeek (2019)',
  LSWORKS = 'LS Works (2018)',
  QUALICORP = 'Qualicorp Realtors App (2018)',
  ENDOVIEW = 'Endoview (2017)',
  CLUBPET = 'ClubPet RJ (2017)',
  YOUBURGER = 'YouBurger (2015)',
};

// Each quest with the role our hero had in it, as listed in the Lore.
const QUESTS_MAP: Record<QUESTS, { role: string; content: React.ReactNode }> = {
  [QUESTS.PORTFOLIO]: { role: 'Personal Project', content: <PortfolioQuest /> },
  [QUESTS.GO_TO_MARKET]: { role: 'Staff Software Engineer - Tech Lead', content: <GoToMarketQuest /> },
  [QUESTS.AI_KNOWLEDGE_BASE]: { role: 'Staff Software Engineer - Tech Lead', content: <AIKnowledgeBaseQuest /> },
  [QUESTS.DIGITAL_HEALTH_APP]: { role: 'Staff Software Engineer - Tech Lead', content: <DigitalHealthAppQuest /> },
  [QUESTS.HAVEN]: { role: 'Staff Software Engineer - Tech Lead', content: <HavenQuest /> },
  [QUESTS.CARING_MODERNIZATION]: { role: 'Senior Software Engineer II', content: <CaringModernizationQuest /> },
  [QUESTS.MICROFRONTENDS]: { role: 'Staff Software Engineer', content: <MicrofrontendsQuest /> },
  [QUESTS.COPAN_PLATFORM]: { role: 'Staff Software Engineer', content: <CopanPlatformQuest /> },
  [QUESTS.INTERVIEW_REVAMP]: { role: 'Senior Software Engineer', content: <InterviewRevampQuest /> },
  [QUESTS.LOFT_MARKETPLACE]: { role: 'Senior Software Engineer', content: <LoftMarketplaceQuest /> },
  [QUESTS.PROSEEK]: { role: 'Senior Full Stack Engineer', content: <ProseekQuest /> },
  [QUESTS.LSWORKS]: { role: 'Full Stack Engineer', content: <LSWorksQuest /> },
  [QUESTS.ENDOVIEW]: { role: 'Full Stack Engineer', content: <EndoviewQuest /> },
  [QUESTS.QUALICORP]: { role: 'Full Stack Engineer', content: <QualicorpQuest /> },
  [QUESTS.CLUBPET]: { role: 'Full Stack Engineer', content: <ClubPetQuest /> },
  [QUESTS.YOUBURGER]: { role: 'Software Engineer Intern', content: <YouBurgerQuest /> },
};

type QuestScrollProps = {
  title: string;
  onClick: () => void;
};

const QuestScroll = (props: QuestScrollProps) => {
  const { title, onClick } = props;
  return (
    <Dialog.Trigger asChild>
      <button onClick={onClick}>
        <img fetchPriority="low" src="/assets/icons/scroll.png" className="icon" alt="" width="80" height="80" />
        {title}
      </button>
    </Dialog.Trigger>
  );
};

export const Quests = () => {
  const [selectedQuest, setSelectedQuest] = useState<QUESTS>();
  // All scrolls share one dialog, and Radix only keeps the last rendered
  // trigger to return focus to, so closing a quest jumped focus (and the page)
  // to the last scroll. Remember the scroll that was actually clicked instead.
  const openedFromRef = useRef<HTMLButtonElement | null>(null);

  const rememberOpenedFrom = (event: React.MouseEvent<HTMLUListElement>) => {
    openedFromRef.current = (event.target as HTMLElement).closest('button');
  };

  const returnFocusToScroll = (event: Event) => {
    event.preventDefault();
    openedFromRef.current?.focus({ preventScroll: true });
  };

  // Radix focuses the first focusable element, 'close scroll' at the very
  // bottom: start at the title instead, so screen readers read the quest
  // from the top.
  const titleRef = useRef<HTMLHeadingElement>(null);

  const focusTitle = (event: Event) => {
    event.preventDefault();
    titleRef.current?.focus({ preventScroll: true });
  };

  const openChange = (isOpen: boolean) => {
    if (!isOpen)
      setSelectedQuest(undefined);
  }

  return (
    <section id="Quests" aria-labelledby="quests-heading" className={clsx("container", styles.quests)}>
      <h2 id="quests-heading" className="sectionTitle">
        <span className="sectionTitle__text">
          Quests<span className="visuallyHidden">,</span>{' '}
          <span className="sectionTitle__label">Projects</span>
        </span>
      </h2>

      <p>
        Our hero has been a part of great adventures; from the simplest to the harshest, he proudly displays it here! 
      </p>

      <Dialog.Root open={selectedQuest !== undefined} onOpenChange={openChange}>
        <ul role="list" className={styles.quests__list} onClickCapture={rememberOpenedFrom}>
          <li>
            <QuestScroll title="Portfolio" onClick={() => setSelectedQuest(QUESTS.PORTFOLIO)} />
          </li>
          <li>
            <QuestScroll title="Digital Health App" onClick={() => setSelectedQuest(QUESTS.DIGITAL_HEALTH_APP)} />
          </li>
          <li>
            <QuestScroll title="Go-to-Market Engine" onClick={() => setSelectedQuest(QUESTS.GO_TO_MARKET)} />
          </li>
          <li>
            <QuestScroll title="AI Knowledge Base" onClick={() => setSelectedQuest(QUESTS.AI_KNOWLEDGE_BASE)} />
          </li>
          <li>
            <QuestScroll title="Haven: AI Spec Generator" onClick={() => setSelectedQuest(QUESTS.HAVEN)} />
          </li>
          <li>
            <QuestScroll title="Caring.com Modernization" onClick={() => setSelectedQuest(QUESTS.CARING_MODERNIZATION)} />
          </li>
          <li>
            <QuestScroll title="Copan Platform" onClick={() => setSelectedQuest(QUESTS.COPAN_PLATFORM)} />
          </li>
          <li>
            <QuestScroll title="Microfrontends: Legacy Projects" onClick={() => setSelectedQuest(QUESTS.MICROFRONTENDS)} />
          </li>
          <li>
            <QuestScroll title="Interviews Revamp" onClick={() => setSelectedQuest(QUESTS.INTERVIEW_REVAMP)} />
          </li>
          <li>
            <QuestScroll title="Loft Marketplace" onClick={() => setSelectedQuest(QUESTS.LOFT_MARKETPLACE)} />
          </li>
          <li>
            <QuestScroll title="ProSeek E-Learning" onClick={() => setSelectedQuest(QUESTS.PROSEEK)} />
          </li>
          <li>
            <QuestScroll title="Qualicorp Realtors App" onClick={() => setSelectedQuest(QUESTS.QUALICORP)} />
          </li>
          <li>
            <QuestScroll title="LS Works" onClick={() => setSelectedQuest(QUESTS.LSWORKS)} />
          </li>
          <li>
            <QuestScroll title="ClubPet RJ" onClick={() => setSelectedQuest(QUESTS.CLUBPET)} />
          </li>
          <li>
            <QuestScroll title="Endoview" onClick={() => setSelectedQuest(QUESTS.ENDOVIEW)} />
          </li>
          <li>
            <QuestScroll title="YouBurger" onClick={() => setSelectedQuest(QUESTS.YOUBURGER)} />
          </li>
        </ul>

        <p className={styles.quests__tip}>
          hey! listen!<br />
          click on the scrolls to read about the projects! 
        </p>

        <Dialog.Portal>
          <Dialog.Overlay className={styles.quests__dialogOverlay} />
          {/* No aria-describedby: the description would be the whole quest,
              read in one go (lists flattened) as the dialog opens. */}
          <Dialog.Content
            className={styles.quests__dialogContent}
            aria-describedby={undefined}
            onOpenAutoFocus={focusTitle}
            onCloseAutoFocus={returnFocusToScroll}
          >
            <div className={clsx(styles.quests__scrollBorder, styles.quests__topScroll)} />

            <div className={styles.quests__dialogScroll}>
              <Dialog.Title ref={titleRef} tabIndex={-1} className={styles.quests__dialogTitle}>
                {selectedQuest}
              </Dialog.Title>
              {selectedQuest !== undefined && (
                <p className={styles.quests__dialogRole}>
                  Role: {QUESTS_MAP[selectedQuest].role}
                </p>
              )}
              <div className={styles.quests__dialogDescription}>
                {selectedQuest !== undefined && QUESTS_MAP[selectedQuest].content}
              </div>

              <Dialog.Close asChild>
                <button
                  className={styles.scrollDialog__closeScroll}
                  onClick={() => setSelectedQuest(undefined)}
                >
                  close scroll
                </button>
              </Dialog.Close>
            </div>

            <div className={clsx(styles.quests__scrollBorder, styles.quests__bottomScroll)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Dialog content only renders when a scroll is opened, so keep every
          quest in the HTML too: crawlers and AI assistants can read them. */}
      <div hidden>
        {Object.entries(QUESTS_MAP).map(([title, { role, content }]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>Role: {role}</p>
            <div>{content}</div>
          </article>
        ))}
      </div>
    </section>
  );
};
