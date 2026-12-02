import type { ReactNode } from 'react';
import './globals.css';

// Корневой layout пустой: <html> задаёт app/[locale]/layout.tsx, чтобы lang был правильным.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
