import type { ReactNode } from 'react';

interface Props { label: string; error?: string; children: ReactNode }

// Etiqueta + control + error debajo del campo
export default function Field({ label, error, children }: Props) {
  return (
    <label className="block">
      <span className="font-medium">{label}</span>
      {children}
      {error && <p className="error mt-1">{error}</p>}
    </label>
  );
}
