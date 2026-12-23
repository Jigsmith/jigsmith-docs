import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import { appName } from '@/lib/shared';

export const metadata: Metadata = {
  title: { default: appName, template: `%s | ${appName}` },
  description: 'How to use Jigsmith: save, organize, open and share small web tools.',
  metadataBase: new URL('https://github.com/momja/jigsmith-docs'),
};

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
