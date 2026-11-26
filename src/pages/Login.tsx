import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { errMsg } from '../api/client';
import Field from '../components/Field';
import Alert from '../components/Alert';

export default function Login() {
  const navigate = useNavigate();
  const [f, setF] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await authService.login(f.email, f.password);
      navigate('/dashboard');
    } catch (err) { setMsg(errMsg(err)); } // 401: "Correo o contraseña incorrectos."
  };

  return (
    <form onSubmit={submit} className="panel max-w-md mx-auto mt-16 space-y-3">
      <h1 className="text-2xl font-bold">Login</h1>
      <Field label="Correo">
        <input className="input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      </Field>
      <Field label="Contraseña">
        <input className="input" type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      </Field>
      {msg && <Alert type="error">{msg}</Alert>}
      <button className="btn w-full">Ingresar</button>
      <Link className="link block" to="/register">Crear cuenta</Link>
    </form>
  );
}
