import { api } from '../api/client';
import type { Loan } from '../types';

export const loanService = {
  mine: async () => (await api.get<Loan[]>('/me/loans')).data,
  giveBack: async (id: number) => (await api.patch<Loan>(`/loans/${id}/return`)).data,
};
