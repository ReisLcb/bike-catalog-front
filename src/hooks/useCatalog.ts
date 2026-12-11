// ============================================================================
// CATALOG HOOKS
// ============================================================================

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import type { Category, Product, PaginatedResponse, Lead } from '@/types';

// Category hooks
export function useCategories(params?: { parentId?: string; includeChildren?: boolean }) {
  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => api.getCategories(params),
    staleTime: 1000 * 60 * 5,
  });
}

export function useCategoryTree() {
  return useQuery({
    queryKey: ['categories', 'tree'],
    queryFn: () => api.getCategoryTree(),
    staleTime: 1000 * 60 * 10,
  });
}

export function useCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: ['category', 'slug', slug],
    queryFn: () => api.getCategoryBySlug(slug),
    enabled: !!slug,
  });
}

// Product hooks
export function useProducts(params?: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  brand?: string;
  condition?: string;
  status?: string;
  isFeatured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: string;
  sortOrder?: string;
}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => api.getProducts(params),
    staleTime: 1000 * 60 * 2,
    placeholderData: (previousData) => previousData,
  });
}

export function useProductBySlug(slug: string) {
  return useQuery({
    queryKey: ['product', 'slug', slug],
    queryFn: () => api.getProductBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 2,
  });
}

export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: ['products', 'featured', limit],
    queryFn: () => api.getFeaturedProducts(limit),
    staleTime: 1000 * 60 * 5,
  });
}

// Store Settings hook
export function useStoreSettings() {
  return useQuery({
    queryKey: ['storeSettings'],
    queryFn: () => api.getStoreSettings(),
    staleTime: 1000 * 60 * 10,
  });
}

// Lead hooks
export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<Lead, 'id' | 'createdAt'>) => api.createLead(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

// Auth hooks
export function useLogin() {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => api.login(email, password),
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: { email: string; password: string; name: string }) => api.register(data),
  });
}

// Admin product hooks (requires auth)
export function useAdminProducts(params?: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  brand?: string;
  condition?: string;
  status?: string;
  isFeatured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: string;
  sortOrder?: string;
}) {
  return useQuery({
    queryKey: ['adminProducts', params],
    queryFn: () => api.getAdminProducts(params),
    staleTime: 1000 * 60 * 2,
    placeholderData: (previousData) => previousData,
  });
}

export function useAdminProductById(id: string) {
  return useQuery({
    queryKey: ['adminProduct', id],
    queryFn: () => api.getAdminProductById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 2,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => api.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => api.updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
    },
  });
}