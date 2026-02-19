import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sport\'s Evolution Atlas | Kviz',
  description: 'Koliko poznaješ sport?',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr">
      <body>{children}</body>
    </html>
  );
}
