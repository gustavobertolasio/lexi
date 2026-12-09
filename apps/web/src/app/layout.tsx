import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Suspense } from 'react';
import { NavProgress } from '@/components/nav-progress';
import { RegisterSW } from '@/components/register-sw';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Lexi · Inglês Jurídico', template: '%s · Lexi' },
  description: 'Prepare-se para o TOLES e domine o inglês jurídico com trilhas curtas, revisão espaçada e metas diárias.',
  applicationName: 'Lexi',
  appleWebApp: { capable: true, title: 'Lexi', statusBarStyle: 'default' },
  icons: { icon: '/icons/icon.svg', apple: '/icons/icon.svg' },
  robots: { index: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#151412' },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = (await cookies()).get('theme')?.value;
  return (
    <html lang="pt-BR" data-theme={theme === 'light' || theme === 'dark' ? theme : undefined}>
      <body>
        <Suspense>
          <NavProgress />
        </Suspense>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
