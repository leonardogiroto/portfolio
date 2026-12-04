import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const DigitalHealthAppQuest = () => {
  return (
    <>
      Cross-platform mobile app for a global pharmaceutical company&apos;s digital health platform.<br /><br />
      Leading (hands-on) the iOS and Android app, owning technical direction, delivery and people management. The challenge was building with shifting requirements and several client stakeholders to align.
      <br /><br />
      <QuestBullets>
        <li>Native health data integrations with Apple Health, Health Connect and continuous monitoring devices;</li>
        <li>Consent-based data sharing, letting patients choose who can see and manage their health data;</li>
        <li>Real-time communication: custom in-app messaging and video calls with LiveKit;</li>
        <li>AI-assisted workflows for technical specs, coding, code review, testing and documentation across the team;</li>
        <li>Turning shifting requirements into clear, achievable scopes for the team, keeping delivery consistent.</li>
      </QuestBullets>
      <span>[ Stack: React Native / Expo / NestJS / TypeScript ]</span>
    </>
  );
};
