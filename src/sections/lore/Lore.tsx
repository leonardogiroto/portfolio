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
            Lore<span className="visuallyHidden">,</span>{' '}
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
              <h4><strong>Staff Software Engineer - Tech Lead</strong>  |  Jun 2025 - Dec 2026</h4>
              <p>
                Mobile initiative for a global pharmaceutical company. Leading (hands-on) the cross-platform iOS and Android app and the Next.js coach portal of a digital health platform, owning technical direction, delivery and people management.<br />
                Delivering native health data integrations, including continuous monitoring devices, with strict quality standards, production observability and AI-assisted workflows.
              </p>

              <h4><strong>Staff Software Engineer - Tech Lead</strong>  |  Jun 2026 - Dec 2026</h4>
              <p>
                Internal AI enablement & Go-to-Market. Leading the technical side of Able&apos;s go-to-market strategy, building a first-party funnel attribution system and AI-driven lead generation initiatives. Contributing reusable Skills and Sub Agents to Able&apos;s internal AI knowledge base.
              </p>

              <h4><strong>Staff Software Engineer - Tech Lead</strong>  |  Jan 2025 - Jun 2025</h4>
              <p>
                Haven project for a global pharmaceutical company. Led a team building an AI-powered document generation platform, using RAG and agentic AI workflows to ground product specs in an existing knowledge base.
              </p>

              <h4><strong>Senior Software Engineer II</strong>  |  Jun 2023 - Dec 2024</h4>
              <p>
                Legacy systems modernization for Caring.com, a US senior care marketplace. Rebuilt the core Reviews and CRM products on a modern stack, then moved to the Platform team to migrate production data with no downtime or data loss.
              </p>
            </LoreExperience>

            <div className="scrollDivider" />

            <LoreExperience title="Loft - Real Estate Startup">
              <h4><strong>Staff Software Engineer</strong>  |  Sep 2022 - Jun 2023</h4>
              <p>
                Platform team owning frontend architecture and platform direction for the Loft Group (Loft and acquired companies). Creating a new platform to scale our Design System for multiple brands and technologies. Leading the team in improving our Design System, focusing on productivity, UX and accessibility.<br />
                Maintaining the Frontend monorepo widely used within the Loft company, cutting CI runs from 30+ to under 10 minutes, and working on making it available for the Loft Group. Working in the development of micro frontends solutions to improve productivity for developers across the group.
              </p>

              <h4><strong>Senior Software Engineer</strong>  |  Apr 2021 - Sep 2022</h4>
              <p>
                Product team taking care of the most strategic products for the company, such as the home details page, creating scalable and engaging experiences, while taking care of SEO and web performance. Growing traffic and time spent in our marketplace, as well as lead conversion.
              </p>

              <h4><strong>Software Engineer</strong>  |  Apr 2020 - Mar 2021</h4>
              <p>
                Platform team focused on frontend scalability. Improving our Design System and building its quality pipeline (component, accessibility (axe) and visual regression tests), and developing tools (Node.js CLIs, generators, Lighthouse reports) to improve teams&apos; observability, productivity and web performance.
              </p>

              <h4><strong>D&I Committee</strong> - Pride at Loft Leadership</h4>
              <p>
                Leadership of Pride at Loft diversity committee, helping create a diverse and inclusive environment for the LGBTQIA+ community.
              </p>
            </LoreExperience>

            <div className="scrollDivider" />

            <LoreExperience title="TG4 - Consultancy">
              <h4><strong>Senior Software Engineer</strong>  |  Jul 2014 – Apr 2020</h4>
              <p>
                Full Stack Engineer on a software house working on web and mobile solutions for big companies and entrepreneurs.<br />
                The stack includes multiple technologies, according to the clients&apos; needs.<br />
                Building high performant systems; sales platforms, e-learning, financial management, among others.
              </p>
              {/* The bullets stay in the text: splitting them out (to hide
                  them from screen readers) shifts the text by a subpixel */}
              <ul role="list">
                <li>● Senior Full Stack Engineer | Jan 2019 - Apr 2020</li>
                <li>● Full Stack Engineer | Jul 2016 - Jan 2019</li>
                <li>● Software Engineer Intern | Jul 2014 - Jul 2016</li>
              </ul>
            </LoreExperience>

            <div className="scrollDivider" />

            <LoreExperience title="Junior Enterprise PUC-Rio">
              <h4><strong>Consultant & Manager</strong>  |  Nov 2012 – Apr 2014</h4>
              <p>
                Responsible for structuring Business Plans for entrepreneurs and developing Websites for diverse clients.<br />
                As manager, responsible for the company&apos;s strategic decisions and managing small teams for both clients and internal projects.
              </p>
            </LoreExperience>
          </div>
        </div>
      </div>

      <div className={clsx(styles.lore__scrollBorder, styles.lore__bottomScroll)} />
    </section>
  );
};
