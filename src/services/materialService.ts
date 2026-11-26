import { api } from '../api/client';
import type { Loan, Material, Page } from '../types';

export const materialService = {
  // Paginación del servidor: ?page=N&size=5
  list: async (page: number) =>
    (await api.get<Page<Material>>('/materials', { params: { page, size: 5 } })).data,
  get: async (id: string) =>
    (await api.get<Material>(`/materials/${id}`)).data,
  // days debe ir como número entero (string -> 400)
  loan: async (id: string, days: number) =>
    (await api.post<Loan>(`/materials/${id}/loans`, { days })).data,
};
