import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { materialService } from '../services/materialService';
import { errMsg, errCode } from '../api/client';
import type { Material } from '../types';
import Field from '../components/Field';

export default function Detail() {
  const id = useParams().id!;
  const [material, setMaterial] = useState<Material | null>(null);
  const [days, setDays] = useState(''); // se guarda como string
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState('');
  const [sending, setSending] = useState(false);

  const load = () => materialService.get(id).then(setMaterial).catch((err) => setMsg(errMsg(err)));
  useEffect(() => { load(); }, [id]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setMsg(''); setOk('');
    const n = Number(days);
    // Validación antes de enviar: entero entre 1 y 7
    if (!days.trim() || !Number.isInteger(n) || n < 1 || n > 7) {
      setError('Ingresa un número entero entre 1 y 7');
      return;
    }
    setError('');
    setSending(true);
    try {
      const loan = await materialService.loan(id, n);
      setOk(`Préstamo #${loan.id} registrado por ${loan.days} días`);
      setDays('');
    } catch (err) {
      setMsg(errCode(err) === 'NO_COPIES' ? 'El material ya no tiene ejemplares disponibles.' : errMsg(err));
    }
    await load(); // GET de nuevo: estado actual del servidor
    setSending(false);
  };

  if (!material) return <p>{msg || 'Cargando...'}</p>;

  return (
    <section className="space-y-4">
      <Link className="text-blue-600" to="/dashboard">Volver</Link>
      <div className="panel space-y-1">
        <h1 className="text-2xl font-bold">{material.title}</h1>
        <p>Descripción: {material.description}</p>
        <p>Autor: {material.author}</p>
        <p>Categoría: {material.category}</p>
        <p>Ejemplares disponibles: {material.availableCopies}</p>
      </div>
      <form onSubmit={submit} noValidate className="panel space-y-3">
        <Field label="Días de Préstamo" error={error}>
          <input className="input" type="number" value={days} onChange={(e) => setDays(e.target.value)} />
        </Field>
        {msg && <p className="error">{msg}</p>}
        {ok && <p className="text-green-700">{ok}</p>}
        <button className="btn" disabled={sending}>{sending ? 'Enviando...' : 'Solicitar préstamo'}</button>
      </form>
    </section>
  );
}
