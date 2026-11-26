import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { errMsg } from '../api/client';
import Field from '../components/Field';
import Alert from '../components/Alert';

export default function Register() {
  const navigate = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim() || f.name.trim().length > 100) er.name = 'Nombre de 1 a 100 caracteres';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Correo inválido';
    if (f.password.length < 8 || f.password.length > 72) er.password = 'De 8 a 72 caracteres';
    setErrors(er);
    if (Object.keys(er).length) return;
    try {
      await authService.register(f.name.trim(), f.email, f.password);
      navigate('/login');
    } catch (err) { setMsg(errMsg(err)); } // p. ej. 409 EMAIL_EXISTS
  };

  return (
    <form onSubmit={submit} noValidate className="panel max-w-md mx-auto mt-16 space-y-3">
      <h1 className="text-2xl font-bold">Registro</h1>
      <Field label="Nombre" error={errors.name}>
        <input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      </Field>
      <Field label="Correo" error={errors.email}>
        <input className="input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      </Field>
      <Field label="Contraseña" error={errors.password}>
        <input className="input" type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      </Field>
      {msg && <Alert type="error">{msg}</Alert>}
      <button className="btn w-full">Registrarme</button>
      <Link className="link block" to="/login">Ir al login</Link>
    </form>
  );
}
