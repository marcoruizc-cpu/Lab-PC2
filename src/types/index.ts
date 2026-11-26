// Contrato de BibliotecaActiva (OpenAPI)
export interface Material { id: number; title: string; author: string; category: string; availableCopies: number; description: string }
export interface Loan { id: number; resourceId: number; resourceName: string; days: number; status: 'ACTIVE' | 'RETURNED' }
export interface Page<T> { items: T[]; page: number; size: number; totalItems: number; totalPages: number }
