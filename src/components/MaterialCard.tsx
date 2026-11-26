import { Link } from 'react-router-dom';
import type { Material } from '../types';

export default function MaterialCard({ material }: { material: Material }) {
  return (
    <article className="panel space-y-1">
      <h2 className="font-bold text-xl">{material.title}</h2>
      <p><span className="font-medium">Autor:</span> {material.author}</p>
      <p><span className="font-medium">Categoría:</span> {material.category}</p>
      <p><span className="font-medium">Ejemplares disponibles:</span> {material.availableCopies}</p>
      <Link className="link inline-block mt-2" to={`/materials/${material.id}`}>Ver detalle →</Link>
    </article>
  );
}
