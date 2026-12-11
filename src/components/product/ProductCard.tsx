// ============================================================================
// PRODUCT CARD COMPONENT
// ============================================================================

import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Tag, Truck, MessageSquare } from 'lucide-react';
import { cn, formatCurrency, calculateDiscount, getStockLabel, getConditionLabel, getProductWhatsAppMessage, getWhatsAppUrl } from '@/utils/helpers';
import { useCatalogStore } from '@/store/catalogStore';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
  showQuickActions?: boolean;
}

export function ProductCard({ product, variant = 'default', showQuickActions = true }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart, addToRecentlyViewed } = useCatalogStore();
  const inWishlist = isInWishlist(product.id);
  const hasDiscount = product.promotionalPrice && product.promotionalPrice < product.price;
  const discount = calculateDiscount(product.price, product.promotionalPrice || 0);
  const stockLabel = getStockLabel(product);
  const conditionLabel = getConditionLabel(product.condition);
  const primaryImage = product.images.find(img => img.isMain) || product.images[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = getProductWhatsAppMessage(product, 'Bicicletaria');
    window.open(getWhatsAppUrl('5511999999999', message), '_blank');
  };

  const isCompact = variant === 'compact';

  if (isCompact) {
    return (
      <Link to={`/produto/${product.slug}`} className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
        <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
          {primaryImage ? (
            <img src={primaryImage.url} alt={primaryImage.alt || product.name} className="w-full h-full object-cover" loading="lazy" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <Truck className="w-8 h-8" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 truncate">{product.name}</h4>
          <p className="text-sm text-gray-500 truncate">{product.brand || product.category?.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-semibold text-primary-600">{formatCurrency(product.promotionalPrice || product.price)}</span>
            {hasDiscount && <span className="text-sm text-gray-400 line-through">{formatCurrency(product.price)}</span>}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article className={cn('card flex flex-col', variant === 'featured' && 'md:flex-row')}>
      {/* Image */}
      <Link to={`/produto/${product.slug}`} className="relative block aspect-[4/3] md:aspect-auto md:w-64 md:flex-shrink-0 overflow-hidden" aria-label={`Ver ${product.name}`}>
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={primaryImage.alt || product.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
            <Truck className="w-12 h-12" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
              -{discount}% OFF
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              Destaque
            </span>
          )}
          {product.condition !== 'NEW' && (
            <span className={cn('text-xs font-bold px-2 py-0.5 rounded', conditionLabel.class)}>
              {conditionLabel.label}
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className={cn(
            'absolute top-3 right-3 p-1.5 rounded-full transition-colors',
            inWishlist
              ? 'bg-red-500 text-white fill-current'
              : 'bg-white/90 text-gray-600 hover:bg-red-50 hover:text-red-500'
          )}
          aria-label={inWishlist ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart className="w-5 h-5" />
        </button>

        {/* Stock indicator */}
        {stockLabel.label === 'Fora de estoque' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium">Indisponível</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 md:p-6 flex flex-col flex-1">
        {/* Category */}
        {product.category && (
          <Link to={`/categoria/${product.category.slug}`} className="text-xs text-primary-600 hover:text-primary-700 font-medium mb-1">
            {product.category.name}
          </Link>
        )}

        {/* Title */}
        <Link to={`/produto/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Brand */}
        {product.brand && (
          <p className="text-sm text-gray-500 mb-3">{product.brand}</p>
        )}

        {/* Short description */}
        {product.shortDescription && !isCompact && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.shortDescription}</p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-bold text-gray-900">
            {formatCurrency(product.promotionalPrice || product.price)}
          </span>
          {hasDiscount && (
            <>
              <span className="text-sm text-gray-400 line-through">{formatCurrency(product.price)}</span>
              <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded">
                {discount}% OFF
              </span>
            </>
          )}
        </div>

        {/* Stock */}
        <div className="flex items-center gap-2 mb-4">
          <span className={cn('badge', stockLabel.class)}>{stockLabel.label}</span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4 text-xs text-gray-500">
          {product.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-2 py-0.5 bg-gray-50 rounded">{tag}</span>
          ))}
        </div>

        {/* Actions */}
        {showQuickActions && (
          <div className="flex gap-2 pt-2 border-t border-gray-100 mt-auto">
            <button
              onClick={handleAddToCart}
              disabled={stockLabel.label === 'Fora de estoque'}
              className="btn btn-primary flex-1"
              aria-label={stockLabel.label === 'Fora de estoque' ? 'Produto indisponível' : `Adicionar ${product.name} ao carrinho`}
            >
              <ShoppingCart className="w-4 h-4" />
              {stockLabel.label === 'Fora de estoque' ? 'Indisponível' : 'Comprar'}
            </button>
            <button
              onClick={handleWhatsApp}
              className="btn btn-whatsapp"
              aria-label={`Perguntar sobre ${product.name} no WhatsApp`}
            >
              <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

