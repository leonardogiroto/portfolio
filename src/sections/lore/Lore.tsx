import clsx from 'clsx';
import styles from './Lore.module.css';
import { LoreExperience } from './components/LoreExperience/LoreExperience';
import { LoreTimeline } from './components/LoreTimeline/LoreTimeline';

export const Lore = () => {
  return (
    <section id="Lore" aria-labelledby="lore-heading" className={styles.lore}>
      <div className={clsx(styles.lore__scrollBorder, styles.lore__topScroll)} />

      <div className={clsx('container', styles.lore__wrapper)}>
        <h2 id="lore-heading" className={clsx('sectionTitle', styles.lore__title)}>
          <span className="sectionTitle__text">
            Lore{' '}
            <span className="sectionTitle__label">Professional Experience</span>
          </span>
        </h2>

        <p className={styles.lore__intro}>
          Our hero&apos;s story as a software sage began in 2012, while still at engineering university, and every challenge since has only deepened his love for software engineering.
        </p>

        <div className={styles.lore__content}>
          <LoreTimeline />
              
          <div className={styles.lore__positions} >
            <LoreExperience title="Able - Consultancy">
              <strong>Staff Software Engineer - Tech Lead</strong>  |  Jun 2025 - Dec 2026<br />
              Mobile initiative for a global pharmaceutical company. Leading (hands-on) the cross-platform iOS and Android app of a digital health platform, owning technical direction, delivery and people management.<br />
              Delivering native health data integrations, including continuous monitoring devices, with strict quality standards, production observability and AI-assisted workflows.
              <br /><br />
              <strong>Staff Software Engineer - Tech Lead</strong>  |  Jun 2026 - Dec 2026<br />
              Internal AI enablement & Go-to-Market. Leading the technical side of Able&apos;s go-to-market strategy, building a first-party funnel attribution system and AI-driven lead generation initiatives. Contributing reusable Skills and Sub Agents to Able&apos;s internal AI knowledge base.
              <br /><br />
              <strong>Staff Software Engineer - Tech Lead</strong>  |  Jan 2025 - Jun 2025<br />
              Haven project for a global pharmaceutical company. Led a team building an AI-powered document generation platform, using RAG and agentic AI workflows to ground product specs in an existing knowledge base.
              <br /><br />
              <strong>Senior Software Engineer II</strong>  |  Jun 2023 - Dec 2024<br />
              Legacy systems modernization for Caring.com, a US senior care marketplace. Rebuilt the Reviews product, one of its core business areas, on a modern stack, then moved to the Platform team to migrate production data with no downtime or data loss.
            </LoreExperience>

            <div className="scrollDivider" />

            <LoreExperience title="Loft - Real Estate Startup">
              <strong>Staff Software Engineer</strong>  |  Sep 2022 - Jun 2023<br />
              Platform team focusing on scaling Frontend solutions for the Loft Group. Creating a new platform to scale our Design System for multiple brands and technologies. Leading the team in improving our Design System, focusing on productivity, UX and accessibility.<br />
              Maintaining the Frontend monorepo widely used within the Loft company and working on making it available for the Loft Group. Working in the development of micro frontends solutions to improve productivity for developers across the group.
              <br /><br />
              <strong>Senior Software Engineer</strong>  |  Apr 2021 - Sep 2022<br />
              Product team taking care of the most strategic products for the company, such as the home details page, creating scalable and engaging experiences, while taking care of SEO and web performance. Growing traffic and time spent in our marketplace, as well as lead conversion.
              <br /><br />
              <strong>Software Engineer</strong>  |  Apr 2020 - Mar 2021<br />
              Platform team focused on frontend scalability. Improving our Design System and developing tools and content to improve teams&apos; observability, productivity and web performance.
              <br /><br />
              <strong>D&I Committee</strong> - Pride at Loft Leadership<br />
              Leadership of Pride at Loft diversity committee, helping create a diverse and inclusive environment for the LGBTQIA+ community.
            </LoreExperience>

            <div className="scrollDivider" />

            <LoreExperience title="TG4 - Consultancy">
              <strong>Senior Software Engineer</strong>  |  Jul 2014 – Apr 2020<br />
              Full Stack Engineer on a software house working on web and mobile solutions for big companies and entrepreneurs.<br />
              The stack includes multiple technologies, according to the clients&apos; needs.<br />
              Building high performant systems; sales platforms, e-learning, financial management, among others.<br /><br />
                ● Senior Full Stack Engineer | Jan 2019 - Apr 2020<br />
                ● Full Stack Engineer | Jul 2016 - Jan 2019<br />
                ● Software Engineer Intern | Jul 2014 - Jul 2016
            </LoreExperience>

            <div className="scrollDivider" />
            
            <LoreExperience title="Junior Enterprise PUC-Rio">
              <strong>Consultant & Manager</strong>  |  Nov 2012 – Apr 2014<br />
              Responsible for structuring Business Plans for entrepreneurs and developing Websites for diverse clients.<br />
              As manager, responsible for the company&apos;s strategic decisions and managing small teams for both clients and internal projects.<br />
            </LoreExperience>
          </div>
        </div>
      </div>

      <div className={clsx(styles.lore__scrollBorder, styles.lore__bottomScroll)} />
    </section>
  );
};
