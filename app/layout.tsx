import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Jarvis - Visualize & Automate Your Savings Goals',
  description: 'A virtual savings jar app for young builders to visually track and automate progress towards their financial goals',
  keywords: ['savings', 'goals', 'finance', 'crypto', 'blockchain', 'Base'],
  authors: [{ name: 'Jarvis Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-bg">
          {children}
        </div>
      </body>
    </html>
  );
}

