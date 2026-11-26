import { useEffect, useState } from 'react';
import { materialService } from '../services/materialService';
import { errMsg } from '../api/client';
import type { Material, Page } from '../types';
import MaterialCard from '../components/MaterialCard';
import Pagination from '../components/Pagination';

export default function Dashboard() {
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0); // al cambiar, repite la consulta
  const [data, setData] = useState<Page<Material> | null>(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  // Un GET al servidor cada vez que cambia la página (o se reintenta)
  useEffect(() => {
    setLoading(true);
    setMsg('');
    materialService.list(page)
      .then(setData)
      .catch((err) => setMsg(errMsg(err)))
      .finally(() => setLoading(false));
  }, [page, retry]);

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Materiales</h1>
      {loading && <p>Cargando...</p>}
      {!loading && msg && (
        <div className="space-y-2">
          <p className="error">{msg}</p>
          <button className="btn" onClick={() => setRetry(retry + 1)}>Reintentar</button>
        </div>
      )}
      {!loading && !msg && data?.items.length === 0 && <p>No hay materiales.</p>}
      {!loading && !msg && (
        <div className="grid grid-cols-2 gap-4">
          {data?.items.map((m) => <MaterialCard key={m.id} material={m} />)}
        </div>
      )}
      <Pagination page={page} total={data?.totalPages ?? 0} disabled={loading} onChange={setPage} />
    </section>
  );
}
