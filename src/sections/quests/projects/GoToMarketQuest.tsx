import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const GoToMarketQuest = () => {
  return (
    <>
      <p>Able&apos;s first-party funnel attribution and AI-driven lead generation.</p>
      <p>Leading the technical side of Able&apos;s go-to-market strategy with the company&apos;s leadership. The challenge was understanding which acquisition channels actually bring prospects in.</p>
      <QuestBullets>
        <li>First-party funnel attribution system, built end to end on PostgreSQL, from schema to a Next.js dashboard, tracking the website and outbound prospecting (Apollo) up to the first contact showing interest;</li>
        <li>AI agents that monitor the web for conversations about AI transformation, mapping who and what they care about and turning them into leads;</li>
        <li>Researching and drafting a publication from the same insights, managed by AI agents with a human in the loop.</li>
      </QuestBullets>
      <p><span>[ Stack: Next.js / React & TypeScript / NestJS / PostgreSQL / AI Agents ]</span></p>
    </>
  );
};
