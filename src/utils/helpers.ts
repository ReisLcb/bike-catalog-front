// ============================================================================
// UTILITY HELPERS
// ============================================================================

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency = 'BRL', locale = 'pt-BR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatPrice(price: number, promotionalPrice?: number): string {
  if (promotionalPrice && promotionalPrice < price) {
    return `${formatCurrency(promotionalPrice)} <span class="text-gray-400 line-through text-sm">${formatCurrency(price)}</span>`;
  }
  return formatCurrency(price);
}

export function calculateDiscount(price: number, promotionalPrice: number): number {
  if (!promotionalPrice || promotionalPrice >= price) return 0;
  return Math.round(((price - promotionalPrice) / price) * 100);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length).trim()}...`;
}

export function getWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/55${cleanPhone}?text=${encodedMessage}`;
}

export function getProductWhatsAppMessage(product: any, tenantName: string): string {
  const price = product.promotionalPrice || product.price;
  return `Olá! Tenho interesse no produto *${product.name}* (${product.sku || 'sem SKU'}) da *${tenantName}*.

Preço: ${formatCurrency(price)}
${product.promotionalPrice ? `*Promoção:* ${formatCurrency(product.promotionalPrice)} (era ${formatCurrency(product.price)})` : ''}

Gostaria de mais informações ou fazer um orçamento.`;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateSEOUrl(baseUrl: string, path: string): string {
  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export function getImageUrl(url: string, width?: number, height?: number, quality = 80): string {
  if (!url) return '/placeholder-product.svg';
  // If using an image CDN like Cloudinary, Imgix, etc., add transformations here
  return url;
}

export function isInStock(product: any): boolean {
  return product.inventory && product.inventory.quantity > 0;
}

export function getStockStatus(product: any): 'in_stock' | 'low_stock' | 'out_of_stock' {
  if (!product.inventory) return 'out_of_stock';
  if (product.inventory.quantity === 0) return 'out_of_stock';
  if (product.inventory.quantity <= (product.inventory.minStock || 5)) return 'low_stock';
  return 'in_stock';
}

export function getStockLabel(product: any): { label: string; class: string } {
  const status = getStockStatus(product);
  switch (status) {
    case 'in_stock':
      return { label: 'Em estoque', class: 'badge-success' };
    case 'low_stock':
      return { label: `Poucas unidades (${product.inventory?.quantity})`, class: 'badge-warning' };
    default:
      return { label: 'Fora de estoque', class: 'badge-danger' };
  }
}

export function getConditionLabel(condition: string): { label: string; class: string } {
  switch (condition) {
    case 'NEW':
      return { label: 'Novo', class: 'badge-primary' };
    case 'USED':
      return { label: 'Usado', class: 'badge-secondary' };
    case 'REFURBISHED':
      return { label: 'Recondicionado', class: 'badge-warning' };
    default:
      return { label: condition, class: 'badge-secondary' };
  }
}