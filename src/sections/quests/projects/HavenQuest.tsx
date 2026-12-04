import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const HavenQuest = () => {
  return (
    <>
      Haven: AI-powered document generation platform for a global pharmaceutical company.<br /><br />
      Leading the team, the challenge was building a structured workflow that produces standardized specs.
      <br /><br />
      <QuestBullets>
        <li>Retrieval-augmented generation (RAG) and agentic AI workflows grounding specs in the existing knowledge base;</li>
        <li>Guided flows that gather and validate requirements with stakeholders before any spec is generated;</li>
        <li>Specs as living documents, refined with AI as requirements shift, instead of generated once and left as is;</li>
        <li>Confluence integration, publishing specs straight to the client&apos;s documentation.</li>
      </QuestBullets>
      <span>[ Stack: Next.js / React & TypeScript / NestJS / LangChain / RAG / AI Agents ]</span>
    </>
  );
};
