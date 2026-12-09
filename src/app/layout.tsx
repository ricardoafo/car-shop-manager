import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { ThemeProvider } from 'next-themes';
import { CookieBanner } from '@/core/components/CookieBanner';
import { InstallPrompt } from '@/core/components/pwa/InstallPrompt';
import { loadClientConfig } from '@/lib/config';
import { getTenantId } from '@/lib/tenant';
import './globals.css';

const TENANT_ID = getTenantId();
const config = loadClientConfig(TENANT_ID);

export const metadata: Metadata = {
  title: config.businessName,
  description: `${config.tagline ?? 'Tu taller de confianza'} — ${config.address.city}`,
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: config.businessName,
  },
};

export const viewport: Viewport = {
  themeColor: config.branding.primaryColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
          {children}
          <CookieBanner />
          <InstallPrompt />
        </ThemeProvider>
      </body>
    </html>
  );
}
