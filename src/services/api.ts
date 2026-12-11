// ============================================================================
// API SERVICE
// ============================================================================

import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import type { PaginatedResponse, ApiError } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('accessToken');
        if (token && config.headers) {
          config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - could redirect to login
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Generic request methods
  async get<T>(url: string, params?: Record<string, any>) {
    const response = await this.client.get<T>(url, { params });
    return response.data;
  }

  async post<T>(url: string, data?: any) {
    const response = await this.client.post<T>(url, data);
    return response.data;
  }

  async put<T>(url: string, data?: any) {
    const response = await this.client.put<T>(url, data);
    return response.data;
  }

  async delete<T>(url: string) {
    const response = await this.client.delete<T>(url);
    return response.data;
  }

  // Catalog-specific methods (public)
  async getCategories(params?: { parentId?: string; includeChildren?: boolean }) {
    return this.get<PaginatedResponse<any>>(`/categories`, params);
  }

  async getCategoryTree() {
    return this.get<{ success: boolean; data: any[] }>(`/categories/tree`);
  }

  async getCategoryBySlug(slug: string) {
    return this.get<{ success: boolean; data: any }>(`/categories/slug/${slug}`);
  }

  async getProducts(params?: {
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
    return this.get<PaginatedResponse<any>>(`/products/catalog`, params);
  }

  async getProductBySlug(slug: string) {
    return this.get<{ success: boolean; data: any }>(`/products/catalog/${slug}`);
  }

  async getFeaturedProducts(limit = 8) {
    return this.get<PaginatedResponse<any>>(`/products/catalog`, {
      isFeatured: true,
      status: 'PUBLISHED',
      limit,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
  }

  async getStoreSettings() {
    return this.get<{ success: boolean; data: any }>(`/settings/public`);
  }

  async createLead(data: any) {
    return this.post<{ success: boolean; data: any }>(`/leads`, data);
  }

  // Auth methods (for admin)
  async login(email: string, password: string) {
    return this.post<{ success: boolean; data: { user: any; tokens: any } }>(`/auth/login`, { email, password });
  }

  async register(data: { email: string; password: string; name: string }) {
    return this.post<{ success: boolean; data: { user: any; tokens: any } }>(`/auth/register`, data);
  }

  async refreshToken(refreshToken: string) {
    return this.post<{ success: boolean; data: any }>(`/auth/refresh`, { refreshToken });
  }

  async changePassword(data: { currentPassword: string; newPassword: string }) {
    return this.put<{ success: boolean; data: any }>(`/auth/change-password`, data);
  }

  // Admin product methods (requires auth)
  async getAdminProducts(params?: {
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
    return this.get<PaginatedResponse<any>>(`/products`, params);
  }

  async getAdminProductById(id: string) {
    return this.get<{ success: boolean; data: any }>(`/products/${id}`);
  }

  async createProduct(data: any) {
    return this.post<{ success: boolean; data: any }>(`/products`, data);
  }

  async updateProduct(id: string, data: any) {
    return this.put<{ success: boolean; data: any }>(`/products/${id}`, data);
  }

  async deleteProduct(id: string) {
    return this.delete<{ success: boolean; data: any }>(`/products/${id}`);
  }
}

export const api = new ApiService();