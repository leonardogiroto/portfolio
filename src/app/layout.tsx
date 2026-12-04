import type { Metadata } from 'next';
import { Cinzel_Decorative, Roboto_Condensed } from 'next/font/google';
import './globals.css';
import { SITE_DESCRIPTION, SITE_LAST_MODIFIED, SITE_TITLE, SITE_URL } from '@/site';

const cinzelDecorative = Cinzel_Decorative({
  variable: '--font-cinzel-decorative',
  weight: ['400', '700'],
  subsets: ['latin'],
});

const robotoCondensed = Roboto_Condensed({
  variable: '--font-roboto-condensed',
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Leonardo Giroto',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: 'Leonardo',
    lastName: 'Giroto',
  },
};

// Structured data that describes this page and the person behind it to
// search engines and AI assistants. A ProfilePage whose main entity is a
// Person: https://schema.org/ProfilePage
const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Leonardo Soares Giroto',
  alternateName: 'Leo Giroto',
  url: SITE_URL,
  image: `${SITE_URL}/assets/images/ProfilePicture.jpg`,
  jobTitle: 'Staff Software Engineer & Tech Lead',
  email: 'mailto:leonardo.giroto@gmail.com',
  description: 'Staff Software Engineer and Tech Lead with 12+ years of full-stack experience and a frontend specialty. Works AI-first, from building RAG and agentic systems to embedding AI into how teams document, build and ship software.',
  worksFor: {
    '@type': 'Organization',
    name: 'Able',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Pontifícia Universidade Católica do Rio de Janeiro (PUC-Rio)',
  },
  knowsLanguage: ['Portuguese', 'English', 'Spanish'],
  knowsAbout: [
    'AI-First Engineering',
    'AI Agents',
    'Context Engineering',
    'Retrieval-Augmented Generation (RAG)',
    'LangChain',
    'Model Context Protocol (MCP)',
    'TypeScript',
    'React',
    'Next.js',
    'React Native',
    'Expo',
    'Design Systems',
    'Web Performance',
    'SEO',
    'Node.js',
    'NestJS',
    'Data Migrations',
    'System Architecture',
    'Technical Leadership',
  ],
  sameAs: ['https://www.linkedin.com/in/leonardo-giroto/'],
};

// The site itself: Google uses its name as the site name shown in search
// results, instead of the bare domain.
const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Leonardo Giroto',
  alternateName: 'Leo Giroto',
  inLanguage: 'en',
  publisher: { '@id': person['@id'] },
};

const profilePage = {
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#profile`,
  url: SITE_URL,
  name: SITE_TITLE,
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  dateModified: SITE_LAST_MODIFIED,
  isPartOf: { '@id': website['@id'] },
  mainEntity: person,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [profilePage, website],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${cinzelDecorative.variable} ${robotoCondensed.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}
