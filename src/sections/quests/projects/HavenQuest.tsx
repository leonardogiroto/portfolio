import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const HavenQuest = () => {
  return (
    <>
      <p>Haven: AI-powered document generation platform for a global pharmaceutical company.</p>
      <p>Leading a team of 3, the challenge was building a structured workflow that produces standardized specs.</p>
      <QuestBullets>
        <li>Multi-agent pipeline (requirements, planning, writing, review) built on LLM APIs, grounding specs in the existing knowledge base with RAG and measured with LLM-as-judge evals and deterministic metrics;</li>
        <li>Guided flows that gather and validate requirements with stakeholders before any spec is generated;</li>
        <li>Specs as living documents, refined with AI as requirements shift, instead of generated once and left as is;</li>
        <li>Model choice tuned for the best balance of quality, cost and latency;</li>
        <li>Specs published straight to the client&apos;s Confluence; their product team went on to use Haven to write the digital health app&apos;s specs.</li>
      </QuestBullets>
      <p><span>[ Stack: Next.js / React & TypeScript / NestJS / LangChain / RAG / AI Agents ]</span></p>
    </>
  );
};
