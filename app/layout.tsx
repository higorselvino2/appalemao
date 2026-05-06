import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { BottomNav } from '@/components/BottomNav';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'DeutschLernen Pro',
  description: 'Aplicativo mobile interativo para aprendizado de alemão voltado para iniciantes absolutos.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${inter.variable}`}>
      <body className="antialiased font-sans bg-slate-50 text-slate-900 pb-20">
        <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative shadow-sm overflow-x-hidden">
          {children}
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
