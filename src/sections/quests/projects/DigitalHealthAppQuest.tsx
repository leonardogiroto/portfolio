import { QuestBullets } from '../components/QuestBullets/QuestBullets';

export const DigitalHealthAppQuest = () => {
  return (
    <>
      <p>Cross-platform mobile app for a global pharmaceutical company&apos;s digital health platform.</p>
      <p>Leading (hands-on) a team of 5 engineers on the iOS and Android app and the Next.js coach portal, owning technical direction, delivery and people management. The challenge was building fast with shifting requirements.</p>
      <QuestBullets>
        <li>High-frequency health data integrations with Apple/Android Health and monitoring devices (e.g., CGM) via Validic;</li>
        <li>Consent-based, audited data sharing and encrypted exchange with a federated data system;</li>
        <li>Real-time communication: custom in-app messaging and video calls with LiveKit;</li>
        <li>Backend-for-frontend combining data from separate services into tailored payloads: fewer round trips and decoupled releases;</li>
        <li>AI-assisted workflows for technical specs, coding, code review, testing and documentation across the team;</li>
        <li>Co-owning the roadmap with product: turning a large backlog, shifting requirements and beta feedback into achievable scopes;</li>
        <li>Beta launched to real users with zero critical (P0) issues, every core flow completed end to end.</li>
      </QuestBullets>
      <p><span>[ Stack: React Native / Expo / Next.js / NestJS / TypeScript ]</span></p>
    </>
  );
};
