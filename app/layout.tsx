import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  axes: ['SOFT', 'WONK', 'opsz'],
});

export const metadata: Metadata = {
  title: 'Suvarna Farms — Pure Turmeric, From Our Soil to Your Kitchen',
  description:
    'Single-origin, stone-ground turmeric from a family farm in Erode. Sun-cured rhizomes, unadulterated powder, and rare Lakadong reserve — delivered with care.',
  openGraph: {
    title: 'Suvarna Farms',
    description: 'Pure turmeric, from our soil to your kitchen.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream-50 text-earth-700 antialiased">
        {children}
      </body>
    </html>
  );
}
