import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const CaringModernizationQuest = () => {
  return (
    <>
      Legacy systems modernization for Caring.com, a US senior care marketplace.<br /><br />
      The challenge was a large-scale modernization of a live marketplace without disrupting the business, from the product experience down to its production data.
      <br /><br />
      <QuestBullets>
        <li>Rebuilt the Reviews product, one of the company&apos;s core business areas, on a modern stack, delivered on the agreed deadline;</li>
        <li>Moved to the Platform team for the most complex part of the project: a data migration pipeline that moved all legacy data into the new system, with no downtime or data loss.</li>
      </QuestBullets>
      <span>[ Stack: Next.js / React & TypeScript / NestJS / Fivetran & Snowflake / AWS SNS & SQS ]</span>
    </>
  );
};
