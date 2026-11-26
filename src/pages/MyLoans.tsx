import { useEffect, useState } from 'react';
import { loanService } from '../services/loanService';
import { errMsg, errCode } from '../api/client';
import type { Loan } from '../types';
import Alert from '../components/Alert';
import ErrorRetry from '../components/ErrorRetry';

// Estado del enum -> texto en pantalla
const STATUS = { ACTIVE: 'Activo', RETURNED: 'Devuelto' };

export default function MyLoans() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');           // error al cargar la lista
  const [actionMsg, setActionMsg] = useState(''); // error de la devolución
  const [ok, setOk] = useState('');
  const [busyId, setBusyId] = useState<number | null>(null); // préstamo en curso

  const load = () => {
    setLoading(true);
    setMsg('');
    return loanService.mine()
      .then(setLoans)
      .catch((err) => setMsg(errMsg(err)))
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const giveBack = async (loan: Loan) => {
    if (!window.confirm(`¿Confirmas la devolución de "${loan.resourceName}"?`)) return;
    setActionMsg(''); setOk('');
    setBusyId(loan.id);
    try {
      await loanService.giveBack(loan.id);
      setOk(`Préstamo #${loan.id} devuelto`);
    } catch (err) {
      setActionMsg(errCode(err) === 'INVALID_STATE'
        ? 'El préstamo cambió de estado y ya no está activo. Se actualizó la lista.'
        : errMsg(err));
    }
    await load(); // GET de nuevo: estado actual del servidor
    setBusyId(null);
  };

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Mis préstamos</h1>
      <div className="space-y-2 mb-3">
        {actionMsg && <Alert type="error">{actionMsg}</Alert>}
        {ok && <Alert type="success">{ok}</Alert>}
      </div>
      {loading && <p>Cargando...</p>}
      {!loading && msg && <ErrorRetry message={msg} onRetry={load} />}
      {!loading && !msg && loans.length === 0 && <p>Aún no tienes préstamos.</p>}
      {!loading && !msg && loans.length > 0 && (
        <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead>
            <tr className="text-left border-b bg-gray-50">
              <th className="p-2">ID</th><th className="p-2">Material</th><th className="p-2">Días</th>
              <th className="p-2">Estado</th><th className="p-2">Acción</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l.id} className="border-b">
                <td className="p-2">#{l.id}</td>
                <td className="p-2">{l.resourceName}</td>
                <td className="p-2">{l.days}</td>
                <td className="p-2">{STATUS[l.status]}</td>
                <td className="p-2">
                  {/* Solo se puede devolver un préstamo ACTIVE */}
                  {l.status === 'ACTIVE' && (
                    <button className="btn" disabled={busyId !== null} onClick={() => giveBack(l)}>
                      {busyId === l.id ? 'Devolviendo...' : 'Devolver'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
