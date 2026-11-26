import { api } from '../api/client';
import type { Material, Page } from '../types';

export const materialService = {
  // Paginación del servidor: ?page=N&size=5
  list: async (page: number) =>
    (await api.get<Page<Material>>('/materials', { params: { page, size: 5 } })).data,
  get: async (id: string) =>
    (await api.get<Material>(`/materials/${id}`)).data,
};
