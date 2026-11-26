import { api } from '../api/client';
import type { Loan } from '../types';

export const loanService = {
  // Préstamos del usuario autenticado (sin paginar)
  mine: async () => (await api.get<Loan[]>('/me/loans')).data,
  // Devolver: ACTIVE -> RETURNED (sin cuerpo)
  giveBack: async (id: number) => (await api.patch<Loan>(`/loans/${id}/return`)).data,
};
