import { Link, useParams } from 'react-router-dom';

// Detalle de un material (se completa en el siguiente punto)
export default function Detail() {
  const id = useParams().id!;
  return (
    <section className="space-y-4">
      <Link className="text-blue-600" to="/dashboard">Volver</Link>
      <h1 className="text-2xl font-bold">Material #{id}</h1>
    </section>
  );
}
