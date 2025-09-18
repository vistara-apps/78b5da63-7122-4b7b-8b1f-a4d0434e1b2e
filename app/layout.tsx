import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jarvis - Visualize & Automate Your Savings Goals',
  description: 'A virtual savings jar app for young builders to visually track and automate progress towards their financial goals.',
  openGraph: {
    title: 'Jarvis - Virtual Savings Jars',
    description: 'Visualize & Automate Your Savings Goals',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen bg-background">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
