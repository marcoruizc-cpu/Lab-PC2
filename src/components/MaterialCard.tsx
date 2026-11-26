import { Link } from 'react-router-dom';
import type { Material } from '../types';

export default function MaterialCard({ material }: { material: Material }) {
  return (
    <article className="panel">
      <h2 className="font-bold text-xl">{material.title}</h2>
      <p>Autor: {material.author}</p>
      <p>Categoría: {material.category}</p>
      <p>Ejemplares disponibles: {material.availableCopies}</p>
      <Link className="text-blue-600" to={`/materials/${material.id}`}>Ver detalle</Link>
    </article>
  );
}
