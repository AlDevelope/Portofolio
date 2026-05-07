import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Mono, Outfit } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Muhammad Almas Jinan | Full Stack Developer',
  description: 'Crafting digital experiences that transcend the ordinary.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmMono.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-[#080808] text-[#F5F5F0] font-outfit antialiased relative selection:bg-[#C9A84C] selection:text-black overflow-x-hidden" suppressHydrationWarning>
        <div className="fixed inset-0 z-[-1] opacity-20 pointer-events-none noise-bg" />
        {children}
      </body>
    </html>
  );
}
