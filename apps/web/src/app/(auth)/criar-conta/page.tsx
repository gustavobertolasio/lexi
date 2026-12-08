import type { Metadata } from 'next';
import { SignUpForm } from './form';

export const metadata: Metadata = { title: 'Criar conta' };

export default function Page() {
  return <SignUpForm />;
}
