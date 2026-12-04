import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Link preview (LinkedIn, Slack, WhatsApp, AI assistants...), generated at
// build time in the same style as the top of the site.
export const alt = 'Leonardo Giroto, Staff Software Engineer and Tech Lead who works AI-first, illustrated as a fantasy sage';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const read = (path: string) => readFileSync(join(process.cwd(), path));
const dataUrl = (path: string) => `data:image/png;base64,${read(path).toString('base64')}`;

// Read once, synchronously, at module level: async file reads inside the
// handler would make it render on every request instead of at build time.
const cinzel = read('src/assets/fonts/CinzelDecorative-Bold.ttf');
const roboto = read('src/assets/fonts/RobotoCondensed-Regular.ttf');
const robotoBold = read('src/assets/fonts/RobotoCondensed-Bold.ttf');
const character = dataUrl('public/assets/images/ColoredCharacterWithGlasses.png');
const scrollBorder = dataUrl('public/assets/images/ScrollBorder.png');
const divider = dataUrl('public/assets/images/TopDivider.png');

export default function Image() {

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          background: '#e8d3b6',
          fontFamily: 'Roboto Condensed',
        }}
      >
        {/* Dark header band, like the site's header */}
        <div
          style={{
            height: 310,
            background: '#2b2b2b',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 52,
          }}
        >
          <div style={{ fontFamily: 'Cinzel Decorative', fontSize: 68, color: '#FFC87B' }}>
            Leonardo Giroto
          </div>
          <div style={{ fontSize: 30, color: '#A79487', marginTop: 4 }}>
            Staff Software Engineer & Tech Lead
          </div>
          <img src={divider} width={900} height={12} style={{ marginTop: 22 }} alt="" />
        </div>

        {/* Torn scroll edge between the header and the parchment */}
        <img
          src={scrollBorder}
          width={1871}
          height={95}
          style={{ position: 'absolute', top: 216, left: -335 }}
          alt=""
        />

        {/* Parchment content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            paddingLeft: 96,
            marginTop: -6,
            width: 790,
            fontSize: 26,
            lineHeight: 1.4,
            color: '#2e2a26',
          }}
        >
          <div>
            Staff Software Engineer and Tech Lead with 12+ years of full-stack experience and a frontend specialty, building and scaling solutions across product and platform teams.
          </div>
          <div style={{ marginTop: 16 }}>
            I work AI-first, from building RAG and agentic systems to embedding AI into how teams document, build and ship software, without trading quality for speed.
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#8b0000', marginTop: 22 }}>
            leothedev.com
          </div>
        </div>

        <img
          src={character}
          width={297}
          height={420}
          style={{ position: 'absolute', right: 96, bottom: 0 }}
          alt=""
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Cinzel Decorative', data: cinzel, weight: 700, style: 'normal' },
        { name: 'Roboto Condensed', data: roboto, weight: 400, style: 'normal' },
        { name: 'Roboto Condensed', data: robotoBold, weight: 700, style: 'normal' },
      ],
    },
  );
}
