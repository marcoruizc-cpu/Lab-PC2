import type { ReactNode } from 'react';

interface Props { type: 'error' | 'success'; children: ReactNode }

// Mensaje de feedback (error o confirmación)
export default function Alert({ type, children }: Props) {
  const color = type === 'error'
    ? 'bg-red-50 border-red-300 text-red-700'
    : 'bg-green-50 border-green-300 text-green-700';
  return <p className={`border rounded p-3 text-sm ${color}`}>{children}</p>;
}
