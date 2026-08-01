import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Signal / vagas com aderência', description: 'Seu radar pessoal de oportunidades.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
