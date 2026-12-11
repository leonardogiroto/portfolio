'use client';

import clsx from 'clsx';
import styles from './SkillSet.module.css';
import { KeyboardEvent, useState } from 'react';
import { SkilLSetIntro } from './components/SkillSetIntro/SkillSetIntro';
import { SkillSetComplementary } from './components/SkillSetComplementary/SkillSetComplementary';
import { SkillSetRole } from './components/SkillSetRole/SkillSetRole';
import { SkillSetDotsList } from './components/SkillSetDotsList/SkillSetDotsList';
import { SkillDescription } from './components/SkillDescription/SkillDescription';
import { SkillListItem } from './components/SkillListItem/SkillListItem';

enum AI_SKILLS {
  AI_FIRST_DEVELOPMENT,
  AI_AGENTS,
  CONTEXT_ENGINEERING,
  SKILLS_AND_SUB_AGENTS,
}

enum FRONTEND_SKILLS {
  INTERFACE_BUILD,
  MOBILE_APPS,
  DESIGN_SYSTEM,
  WEB_PERFORMANCE,
}

enum BACKEND_SKILLS {
  APIS_BUILD,
  DATABASES,
  DATA_MIGRATIONS,
  SYSTEM_ARCHITECTURE,
}

// Each skill group is a tablist (WAI-ARIA tabs pattern): the arrow keys, Home
// and End move focus between its tabs and select the focused one, like a click.
const onSkillTabsKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const current = tabs.indexOf(event.target as HTMLButtonElement);
  if (current === -1)
    return;

  const last = tabs.length - 1;
  const nextByKey: Record<string, number> = {
    ArrowRight: current === last ? 0 : current + 1,
    ArrowLeft: current === 0 ? last : current - 1,
    Home: 0,
    End: last,
  };
  const next = nextByKey[event.key];
  if (next === undefined)
    return;

  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
};

export const SkillSet = () => {
  const [selectedAISkill, setSelectedAISkill] = useState<AI_SKILLS>(AI_SKILLS.AI_FIRST_DEVELOPMENT);
  const [selectedFrontendSkill, setSelectedFrontendSkill] = useState<FRONTEND_SKILLS>(FRONTEND_SKILLS.INTERFACE_BUILD);
  const [selectedBackendSkill, setSelectedBackendSkill] = useState<BACKEND_SKILLS>(BACKEND_SKILLS.APIS_BUILD);

  return (
    <section id="SkillSet" aria-labelledby="skillset-heading" className={clsx("container", styles.skills)}>
      <h2 id="skillset-heading" className="sectionTitle">
        <span className="sectionTitle__text">
          Character Skillset<span className="visuallyHidden">,</span>{' '}
          <span className="sectionTitle__label">Skills</span>
        </span>
      </h2>

      <SkilLSetIntro />

      <div className="divider" />

      <SkillSetRole id="skills-frontend-heading" title="Primary Role: Frontend Engineer">
        These skills are where our hero excels<br />and has focused his efforts over the years.
      </SkillSetRole>

      <div className={styles.skills__selection}>
        <div>
          <ul
            role="tablist"
            aria-labelledby="skills-frontend-heading"
            className={styles.skills__list}
            onKeyDown={onSkillTabsKeyDown}
          >
            <SkillListItem
              isSelected={selectedFrontendSkill === FRONTEND_SKILLS.INTERFACE_BUILD}
              title="Building Interfaces"
              iconSrc="/assets/icons/diamond"
              onSkillClick={() => setSelectedFrontendSkill(FRONTEND_SKILLS.INTERFACE_BUILD)}
            />

            <SkillListItem
              isSelected={selectedFrontendSkill === FRONTEND_SKILLS.MOBILE_APPS}
              title="Mobile Apps"
              iconSrc="/assets/icons/dialog"
              onSkillClick={() => setSelectedFrontendSkill(FRONTEND_SKILLS.MOBILE_APPS)}
            />

            <SkillListItem
              isSelected={selectedFrontendSkill === FRONTEND_SKILLS.DESIGN_SYSTEM}
              title="Design Systems"
              iconSrc="/assets/icons/book"
              onSkillClick={() => setSelectedFrontendSkill(FRONTEND_SKILLS.DESIGN_SYSTEM)}
            />

            <SkillListItem
              isSelected={selectedFrontendSkill === FRONTEND_SKILLS.WEB_PERFORMANCE}
              title="Web Performance & SEO"
              iconSrc="/assets/icons/core"
              onSkillClick={() => setSelectedFrontendSkill(FRONTEND_SKILLS.WEB_PERFORMANCE)}
            />
          </ul>

          <SkillSetDotsList
            keyBase="Frontend"
            items={[FRONTEND_SKILLS.INTERFACE_BUILD, FRONTEND_SKILLS.MOBILE_APPS, FRONTEND_SKILLS.DESIGN_SYSTEM, FRONTEND_SKILLS.WEB_PERFORMANCE]}
            selected={selectedFrontendSkill}
          />
        </div>

        <p className={styles.skills_descriptionHint} aria-hidden>
          hey! listen! click the icons to read details on skills.
        </p>

        <div id="Frontend_Skill" className={styles.skills_description}>
          <SkillDescription
            isSelected={selectedFrontendSkill !== FRONTEND_SKILLS.INTERFACE_BUILD}
            iconSrc="/assets/icons/diamond.png"
            title="Building Interfaces"
          >
            <p>Creates interfaces with great user experiences, to achieve business goals and impress users.</p>
            <p>Builds scalable web apps with React, Next.js and TypeScript, on top of solid accessibility foundations (also knows Angular).</p>
            <p>Manages state with TanStack Query, Zustand and React Hook Form; tests with Jest, React Testing Library and Cypress.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedFrontendSkill !== FRONTEND_SKILLS.MOBILE_APPS}
            iconSrc="/assets/icons/dialog.png"
            title="Mobile Apps"
          >
            <p>Builds robust cross-platform iOS and Android apps with React Native and Expo, from custom in-app messaging to secure Keycloak authentication.</p>
            <p>Delivers native integrations, such as health data from continuous monitoring devices, with strict reliability.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedFrontendSkill !== FRONTEND_SKILLS.DESIGN_SYSTEM}
            iconSrc="/assets/icons/book.png"
            title="Design Systems"
          >
            <p>Uses Design Systems to build accessible<br />and consistent interfaces more efficiently.</p>
            <p>Creates Design Systems from scratch enhancing company-wide productivity and delivery quality, while giving AI tools a consistent foundation to build on.</p>
            <p>Builds them with design tokens in Style Dictionary and documentation in Storybook.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedFrontendSkill !== FRONTEND_SKILLS.WEB_PERFORMANCE}
            iconSrc="/assets/icons/core.png"
            title="Web Performance & SEO"
          >
            <p>Builds performant Frontends with solid SEO and Web Vitals, ready to be found by search engines and AI assistants alike.</p>
            <p>Investigates bottlenecks and enhances the performance of web applications, providing better UX and lead conversion.</p>
          </SkillDescription>
        </div>
      </div>

      <div className="divider" />

      <SkillSetRole id="skills-ai-heading" title="Specialization: AI-First Engineer">
        In his recent quests at Able, AI stopped being a side quest<br />and became how our hero works.
      </SkillSetRole>

      <div className={styles.skills__selection}>
        <div>
          <ul
            role="tablist"
            aria-labelledby="skills-ai-heading"
            className={styles.skills__list}
            onKeyDown={onSkillTabsKeyDown}
          >
            <SkillListItem
              isSelected={selectedAISkill === AI_SKILLS.AI_FIRST_DEVELOPMENT}
              title="AI-First Development"
              iconSrc="/assets/icons/flag"
              onSkillClick={() => setSelectedAISkill(AI_SKILLS.AI_FIRST_DEVELOPMENT)}
            />

            <SkillListItem
              isSelected={selectedAISkill === AI_SKILLS.AI_AGENTS}
              title="AI Agents"
              iconSrc="/assets/icons/egg"
              onSkillClick={() => setSelectedAISkill(AI_SKILLS.AI_AGENTS)}
            />

            <SkillListItem
              isSelected={selectedAISkill === AI_SKILLS.CONTEXT_ENGINEERING}
              title="Context Engineering"
              iconSrc="/assets/icons/feathers"
              onSkillClick={() => setSelectedAISkill(AI_SKILLS.CONTEXT_ENGINEERING)}
            />

            <SkillListItem
              isSelected={selectedAISkill === AI_SKILLS.SKILLS_AND_SUB_AGENTS}
              title="Skills & Sub Agents"
              iconSrc="/assets/icons/plus"
              onSkillClick={() => setSelectedAISkill(AI_SKILLS.SKILLS_AND_SUB_AGENTS)}
            />
          </ul>

          <SkillSetDotsList
            keyBase="AI"
            items={[AI_SKILLS.AI_FIRST_DEVELOPMENT, AI_SKILLS.AI_AGENTS, AI_SKILLS.CONTEXT_ENGINEERING, AI_SKILLS.SKILLS_AND_SUB_AGENTS]}
            selected={selectedAISkill}
          />
        </div>

        <p className={styles.skills_descriptionHint} aria-hidden>
          hey! listen! click the icons to read details on skills.
        </p>

        <div id="AI_Skill" className={styles.skills_description}>
          <SkillDescription
            isSelected={selectedAISkill !== AI_SKILLS.AI_FIRST_DEVELOPMENT}
            iconSrc="/assets/icons/flag.png"
            title="AI-First Development"
          >
            <p>Uses AI across the whole delivery cycle: scoping, coding, review, testing and documentation, with MCP-connected tools and strict quality standards.</p>
            <p>Works daily with Cursor and Claude Code,<br />leading teams in AI-assisted workflows.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedAISkill !== AI_SKILLS.AI_AGENTS}
            iconSrc="/assets/icons/egg.png"
            title="AI Agents"
          >
            <p>Builds agentic AI workflows that gather context, validate and act, with humans in the loop where it matters.</p>
            <p>Designs them as real services with LangChain and NestJS, from guided requirement flows to AI-driven lead generation.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedAISkill !== AI_SKILLS.CONTEXT_ENGINEERING}
            iconSrc="/assets/icons/feathers.png"
            title="Context Engineering"
          >
            <p>Gives AI the right context to produce accurate and consistent results, combining retrieval-augmented generation (RAG), prompt design and structured inputs.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedAISkill !== AI_SKILLS.SKILLS_AND_SUB_AGENTS}
            iconSrc="/assets/icons/plus.png"
            title="Skills & Sub Agents"
          >
            <p>Builds reusable Skills and Sub Agents that teams across the company share and use in their projects, helping teams move from ad-hoc prompting to repeatable AI-assisted workflows.</p>
          </SkillDescription>
        </div>
      </div>

      <div className="divider" />

      <SkillSetRole id="skills-backend-heading" title="Secondary Role: Backend Engineer">
        A great sage knows his way around and<br />has the broad knowledge to face any challenge.
      </SkillSetRole>

      <div className={styles.skills__selection}>
        <div>
          <ul
            role="tablist"
            aria-labelledby="skills-backend-heading"
            className={styles.skills__list}
            onKeyDown={onSkillTabsKeyDown}
          >
            <SkillListItem
              isSelected={selectedBackendSkill === BACKEND_SKILLS.APIS_BUILD}
              title="APIs & Services"
              iconSrc="/assets/icons/map"
              onSkillClick={() => setSelectedBackendSkill(BACKEND_SKILLS.APIS_BUILD)}
            />

            <SkillListItem
              isSelected={selectedBackendSkill === BACKEND_SKILLS.DATABASES}
              title="Databases"
              iconSrc="/assets/icons/egg"
              onSkillClick={() => setSelectedBackendSkill(BACKEND_SKILLS.DATABASES)}
            />

            <SkillListItem
              isSelected={selectedBackendSkill === BACKEND_SKILLS.DATA_MIGRATIONS}
              title="Data Migrations"
              iconSrc="/assets/icons/portal"
              onSkillClick={() => setSelectedBackendSkill(BACKEND_SKILLS.DATA_MIGRATIONS)}
            />

            <SkillListItem
              isSelected={selectedBackendSkill === BACKEND_SKILLS.SYSTEM_ARCHITECTURE}
              title="System Architecture"
              iconSrc="/assets/icons/balance"
              onSkillClick={() => setSelectedBackendSkill(BACKEND_SKILLS.SYSTEM_ARCHITECTURE)}
            />
          </ul>

          <SkillSetDotsList
            keyBase="Backend"
            items={[BACKEND_SKILLS.APIS_BUILD, BACKEND_SKILLS.DATABASES, BACKEND_SKILLS.DATA_MIGRATIONS, BACKEND_SKILLS.SYSTEM_ARCHITECTURE]}
            selected={selectedBackendSkill}
          />
        </div>

        <p className={styles.skills_descriptionHint} aria-hidden>
          hey! listen! click the icons to read details on skills.
        </p>

        <div id="Backend_Skill" className={styles.skills_description}>
          <SkillDescription
            isSelected={selectedBackendSkill !== BACKEND_SKILLS.APIS_BUILD}
            iconSrc="/assets/icons/map.png"
            title="APIs & Services"
          >
            <p>Builds APIs and services with Node.js and NestJS, including services that integrate LLMs and expose tools for AI agents.</p>
            <p>Creates scalable REST and GraphQL APIs, proposing solutions based on the requirements (Authentication, BFFs, Gateways, etc.).</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedBackendSkill !== BACKEND_SKILLS.DATABASES}
            iconSrc="/assets/icons/egg.png"
            title="Databases"
          >
            <p>Designs data models that serve both products and AI, from relational schemas to vector databases for RAG.</p>
            <p>Proposes usage of the right tools for the right job (SQL vs NoSQL) and solutions for scalability (Query optimization, indexes, replicas, etc.).</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedBackendSkill !== BACKEND_SKILLS.DATA_MIGRATIONS}
            iconSrc="/assets/icons/portal.png"
            title="Data Migrations"
          >
            <p>Moves production data from legacy systems to new ones, minimizing stakeholder impact and ensuring no data loss.</p>
            <p>Designs data migration pipelines that flow legacy data into the new system during large-scale modernizations.</p>
          </SkillDescription>

          <SkillDescription
            isSelected={selectedBackendSkill !== BACKEND_SKILLS.SYSTEM_ARCHITECTURE}
            iconSrc="/assets/icons/balance.png"
            title="System Architecture"
          >
            <p>Helps shape backend architecture, choosing between modular monoliths, microservices and serverless to fit the problem.</p>
            <p>Balances complexity, cost and team autonomy, so teams can ship faster without over-engineering.</p>
          </SkillDescription>
        </div>
      </div>

      <div className="divider" />

      <SkillSetComplementary />
    </section>
  );
};
