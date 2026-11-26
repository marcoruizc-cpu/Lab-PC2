interface Props { page: number; total: number; disabled: boolean; onChange: (p: number) => void }

export default function Pagination({ page, total, disabled, onChange }: Props) {
  return (
    <nav className="flex gap-4 justify-center items-center mt-5">
      <button className="btn" disabled={disabled || page <= 1 || total === 0}
              onClick={() => onChange(page - 1)}>Anterior</button>
      <span>Página {total === 0 ? 0 : page} de {total}</span>
      <button className="btn" disabled={disabled || page >= total}
              onClick={() => onChange(page + 1)}>Siguiente</button>
    </nav>
  );
}
