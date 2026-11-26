import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { materialService } from '../services/materialService';
import { errMsg, errCode } from '../api/client';
import type { Material } from '../types';
import Field from '../components/Field';
import Alert from '../components/Alert';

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
      // 409: sin ejemplares
      setMsg(errCode(err) === 'NO_COPIES' ? 'El material ya no tiene ejemplares disponibles.' : errMsg(err));
    }
    await load(); // GET de nuevo: estado actual del servidor
    setSending(false);
  };

  if (!material) return msg ? <Alert type="error">{msg}</Alert> : <p>Cargando...</p>;

  return (
    <section className="space-y-4">
      <Link className="link" to="/dashboard">← Volver</Link>
      <div className="panel space-y-1">
        <h1 className="text-2xl font-bold">{material.title}</h1>
        <p><span className="font-medium">Descripción:</span> {material.description}</p>
        <p><span className="font-medium">Autor:</span> {material.author}</p>
        <p><span className="font-medium">Categoría:</span> {material.category}</p>
        <p><span className="font-medium">Ejemplares disponibles:</span> {material.availableCopies}</p>
      </div>
      <form onSubmit={submit} noValidate className="panel space-y-3">
        <h2 className="text-xl font-bold">Solicitar préstamo</h2>
        <Field label="Días de Préstamo" error={error}>
          <input className="input" type="number" min={1} max={7} placeholder="Entre 1 y 7"
                 value={days} onChange={(e) => setDays(e.target.value)} />
        </Field>
        {msg && <Alert type="error">{msg}</Alert>}
        {ok && <Alert type="success">{ok}</Alert>}
        <button className="btn" disabled={sending}>{sending ? 'Enviando...' : 'Solicitar préstamo'}</button>
      </form>
    </section>
  );
}
