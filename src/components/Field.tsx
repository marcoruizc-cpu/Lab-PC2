import type { ReactNode } from 'react';

interface Props { label: string; error?: string; children: ReactNode }

export default function Field({ label, error, children }: Props) {
  return (
    <label className="block">
      {label}
      {children}
      {error && <p className="error">{error}</p>}
    </label>
  );
}
