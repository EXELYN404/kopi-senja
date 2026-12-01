import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Kopi Senja — Kedai Kopi',
  description: 'Kedai kopi lokal dengan biji kopi pilihan, manual brew, dan suasana hangat.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}