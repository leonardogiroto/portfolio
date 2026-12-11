import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const CaringModernizationQuest = () => {
  return (
    <>
      <p>Legacy systems modernization for Caring.com, a US senior care marketplace.</p>
      <p>The challenge was a large-scale modernization of a live marketplace without disrupting the business, from the product experience down to its production data.</p>
      <QuestBullets>
        <li>Rebuilt the core Reviews and CRM products on a modern stack and was on call for their launch; both fully replaced the legacy systems and are still in use, with Reviews delivered on the agreed deadline;</li>
        <li>Query and UI optimizations: key screens went from several seconds to under a second;</li>
        <li>Moved to the Platform team for the most complex part: a data migration pipeline moving all legacy data with no downtime or data loss.</li>
      </QuestBullets>
      <p><span>[ Stack: Next.js / React & TypeScript / NestJS / GraphQL / PostgreSQL / Fivetran & Snowflake / AWS SNS & SQS ]</span></p>
    </>
  );
};
