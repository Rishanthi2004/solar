import type { Metadata } from 'next';
import { AppShell } from '@/src/components/AppShell';
import './globals.css';

export const metadata: Metadata = {
  title: 'MASIMAGAM SOLAR AND BATTERY | Solar & Battery Solutions in Thottiyam',
  description:
    'MASIMAGAM SOLAR AND BATTERY — Three Solutions. One Trusted Name. Solar systems, batteries, lithium storage, UPS (Online/Offline), on-grid/off-grid solar, DC Home / RO, CCTV installation, and solar pump sets at Salem Main Road, Opposite Matha School, Thottiyam – 621215.',
  keywords: [
    'MASIMAGAM SOLAR AND BATTERY',
    'solar panels Thottiyam',
    'battery sales Thottiyam',
    'solar water pump Tamil Nadu',
    'on-grid solar systems',
    'off-grid solar systems',
    'UPS',
    'CCTV installation',
  ],
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F4F7FA] text-[#162B47] antialiased selection:bg-[#E89B2D]/25 selection:text-[#162B47]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
