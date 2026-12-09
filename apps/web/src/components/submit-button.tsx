'use client';

import { useFormStatus } from 'react-dom';

/** Botão de formulário com server action: desabilita e mostra o texto de espera enquanto envia. */
export function SubmitButton({ children, pendingText, className = 'btn' }: { children: React.ReactNode; pendingText: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button className={className} disabled={pending} aria-busy={pending}>
      {pending ? (
        <>
          <span className="spinner" aria-hidden="true" />
          {pendingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}
