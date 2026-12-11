// ============================================================================
// CATALOG TYPES
// ============================================================================

export interface StoreSettings {
  storeName: string;
  logo?: string;
  banner?: string;
  description?: string;
  primaryColor: string;
  secondaryColor: string;
  whatsappNumber: string;
  address?: string;
  phone?: string;
  email?: string;
  socialMedia?: Record<string, any>;
  businessHours?: BusinessHours[];
  seo?: Record<string, any>;
  allowRegistration: boolean;
  requireEmailVerification: boolean;
  defaultCurrency: string;
  timezone: string;
  dateFormat: string;
  timeFormat: string;
  whatsappEnabled: boolean;
}

export interface BusinessHours {
  dayOfWeek: number; // 0 = Sunday, 6 = Saturday
  openTime: string; // HH:mm
  closeTime: string; // HH:mm
  isClosed: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  sortOrder: number;
  isActive: boolean;
  parentId?: string;
  parent?: Category;
  children?: Category[];
  _count?: { products: number };
}

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  sortOrder: number;
  isMain: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  sku?: string;
  barcode?: string;
  categoryId?: string;
  category?: Category;
  brand?: string;
  model?: string;
  year?: number;
  condition: 'NEW' | 'USED' | 'REFURBISHED';
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  price: number;
  promotionalPrice?: number;
  costPrice?: number;
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
  tags: string[];
  specifications: Record<string, any>;
  isFeatured: boolean;
  images: ProductImage[];
  inventory?: Inventory;
  createdAt: string;
  updatedAt: string;
}

export interface Inventory {
  id: string;
  productId: string;
  quantity: number;
  reservedQuantity: number;
  minStock: number;
  maxQuantity?: number;
  location?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
  statusCode: number;
}

export interface Lead {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  source: 'WHATSAPP' | 'WEBSITE' | 'SOCIAL_MEDIA' | 'EMAIL' | 'PHONE' | 'IN_STORE' | 'REFERRAL' | 'OTHER';
  status: 'NEW' | 'IN_NEGOTIATION' | 'CONVERTED' | 'LOST';
  productId?: string;
  product?: Product;
  assignedToId?: string;
  assignedTo?: { id: string; name: string; email: string };
  message?: string;
  notes?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WhatsAppMessage {
  phone: string;
  message: string;
}

export interface SEOData {
  title: string;
  description: string;
  image?: string;
  url: string;
  type: 'website' | 'product' | 'article';
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'ADMIN' | 'MANAGER' | 'STAFF';
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResponse {
  success: boolean;
  data: {
    user: User;
    tokens: AuthTokens;
  };
  message: string;
}