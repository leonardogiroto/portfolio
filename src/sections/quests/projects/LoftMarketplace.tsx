import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const LoftMarketplaceQuest = () => {
  return (
    <>
      <p>Real Estate Marketplace.</p>
      <p>Product team of 4 engineers taking care of the most strategic products for the company, such as the home details page, creating scalable and engaging experiences. Had big challenges on a lot of legacy code to be improved and optimized.</p>
      <QuestBullets>
        <li>More than doubled page views to visits schedules conversions (core business goal) in under a year, with user interviews and A/B tests (LaunchDarkly) shaping what got built;</li>
        <li>Performance Optimization: from Very Poor scores to scores of Excellent in Desktop and Very Good on Mobile;</li>
        <li>SEO Optimization: significant growth in organic leads;</li>
        <li>Evolution of legacy code: high improvements on DevExperience and delivery/deploy speed.</li>
      </QuestBullets>
      <p><span>[ Stack: NextJS SSR / React & Typescript ]</span></p>
    </>
  );
};
