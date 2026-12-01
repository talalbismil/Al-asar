import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IQRA | Integrated Islamic Education',
  description: 'An integrated digital platform for Islamic and contemporary education.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
