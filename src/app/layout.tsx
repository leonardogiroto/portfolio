import type { Metadata } from 'next';
import { Cinzel_Decorative, Roboto_Condensed } from 'next/font/google';
import './globals.css';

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
  title: 'Leonardo Giroto | Portfolio',
  description: 'Software Engineer Personal Portfolio by Leonardo Soares Giroto',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${cinzelDecorative.variable} ${robotoCondensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
