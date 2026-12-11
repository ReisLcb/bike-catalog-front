// ============================================================================
// CATEGORY CARD COMPONENT
// ============================================================================

import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/utils/helpers';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  variant?: 'grid' | 'list';
  showCount?: boolean;
}

export function CategoryCard({ category, variant = 'grid', showCount = true }: CategoryCardProps) {
  const hasImage = category.image;

  if (variant === 'list') {
    return (
      <Link
        to={`/categoria/${category.slug}`}
        className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-primary-50 transition-colors"
      >
        {hasImage && (
          <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50">
            <img src={category.image!} alt={category.name} className="w-full h-full object-cover" loading="lazy" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{category.name}</h3>
          {category.description && (
            <p className="text-sm text-gray-500 truncate mt-1">{category.description}</p>
          )}
        </div>
        {showCount && category._count && (
          <span className="text-sm text-gray-500 px-3 py-1 bg-gray-50 rounded-full">
            {category._count.products} produtos
          </span>
        )}
        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
      </Link>
    );
  }

  return (
    <Link
      to={`/categoria/${category.slug}`}
      className="card flex flex-col overflow-hidden"
    >
      {hasImage ? (
        <div className="relative aspect-square overflow-hidden">
          <img
            src={category.image!}
            alt={category.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      ) : (
        <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
          <ChevronRight className="w-16 h-16 text-primary-300" />
        </div>
      )}

      <div className={cn('p-4 md:p-6 flex-1 flex flex-col', hasImage ? 'relative' : '')}>
        <h3 className={cn('font-semibold text-lg', hasImage ? 'text-white' : 'text-gray-900')}>
          {category.name}
        </h3>
        {category.description && (
          <p className={cn('text-sm mt-2 line-clamp-2', hasImage ? 'text-gray-200' : 'text-gray-500')}>
            {category.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between">
          {showCount && category._count && (
            <span className={cn(
              'text-sm font-medium px-3 py-1 rounded-full',
              hasImage
                ? 'bg-white/20 text-white'
                : 'bg-primary-100 text-primary-700'
            )}>
              {category._count.products} produtos
            </span>
          )}
          <span className={cn(
            'flex items-center gap-1 text-sm font-medium',
            hasImage ? 'text-white' : 'text-primary-600'
          )}>
            Ver produtos
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}