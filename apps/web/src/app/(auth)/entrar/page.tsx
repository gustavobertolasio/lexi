import type { Metadata } from 'next';
import { SignInForm } from './form';

export const metadata: Metadata = { title: 'Entrar' };

export default async function Page({ searchParams }: { searchParams: Promise<{ excluida?: string }> }) {
  const { excluida } = await searchParams;
  return <SignInForm deleted={excluida === '1'} />;
}
