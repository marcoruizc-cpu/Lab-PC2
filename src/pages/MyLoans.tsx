import { useEffect, useState } from 'react';
import { loanService } from '../services/loanService';
import { errMsg } from '../api/client';
import type { Loan } from '../types';

// Estado del enum -> texto en pantalla
const STATUS = { ACTIVE: 'Activo', RETURNED: 'Devuelto' };

export default function MyLoans() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const load = () => {
    setLoading(true);
    setMsg('');
    loanService.mine()
      .then(setLoans)
      .catch((err) => setMsg(errMsg(err)))
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Mis préstamos</h1>
      {loading && <p>Cargando...</p>}
      {!loading && msg && (
        <div className="space-y-2">
          <p className="error">{msg}</p>
          <button className="btn" onClick={load}>Reintentar</button>
        </div>
      )}
      {!loading && !msg && loans.length === 0 && <p>Aún no tienes préstamos.</p>}
      {!loading && !msg && loans.length > 0 && (
        <table className="w-full bg-white border">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">ID</th><th className="p-2">Material</th><th className="p-2">Días</th><th className="p-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l.id} className="border-b">
                <td className="p-2">#{l.id}</td>
                <td className="p-2">{l.resourceName}</td>
                <td className="p-2">{l.days}</td>
                <td className="p-2">{STATUS[l.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
