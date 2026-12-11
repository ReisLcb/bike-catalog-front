// ============================================================================
// CATALOG PAGE
// ============================================================================

import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, X, ChevronDown, Grid, List, Truck, Shield, RotateCcw } from 'lucide-react';
import { useProducts, useCategoryTree } from '@/hooks/useCatalog';
import { ProductCard } from '@/components/product/ProductCard';
import { CategoryCard } from '@/components/category/CategoryCard';
import { useCatalogStore } from '@/store/catalogStore';
import { cn, formatCurrency } from '@/utils/helpers';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { cart, sidebarOpen, setSidebarOpen, filters, setFilters, resetFilters } = useCatalogStore();

  // Sync URL params with store
  const page = parseInt(searchParams.get('page') || '1');
  const categoryId = searchParams.get('categoryId');
  const search = searchParams.get('search');
  const sortBy = searchParams.get('sortBy') || 'createdAt';
  const sortOrder = searchParams.get('sortOrder') || 'desc';
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const inStock = searchParams.get('inStock') === 'true';

  const { data: productsData, isLoading, isFetching } = useProducts({
    page,
    limit: 12,
    search: search || undefined,
    categoryId: categoryId || undefined,
    sortBy,
    sortOrder: sortOrder as 'asc' | 'desc',
    minPrice: minPrice ? parseFloat(minPrice) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    inStock: inStock || undefined,
  });

  const { data: categories } = useCategoryTree();

  // Update filters from URL on mount
  useEffect(() => {
    setFilters({
      search: search || '',
      categoryId,
      sortBy,
      sortOrder: sortOrder as 'asc' | 'desc',
      minPrice: minPrice ? parseFloat(minPrice) : null,
      maxPrice: maxPrice ? parseFloat(maxPrice) : null,
      inStockOnly: inStock,
    });
  }, [search, categoryId, sortBy, sortOrder, minPrice, maxPrice, inStock, setFilters]);

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters(newFilters);
    const params = new URLSearchParams(searchParams);

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value === null || value === '' || value === false) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    params.set('page', '1');
    setSearchParams(params);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  };

  const clearFilters = () => {
    resetFilters();
    const params = new URLSearchParams();
    setSearchParams(params);
  };

  const hasActiveFilters = filters.search || filters.categoryId || filters.minPrice || filters.maxPrice || filters.inStockOnly;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="container-main py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Catálogo</h1>
              <p className="text-gray-600 mt-2">
                {productsData?.meta.total || 0} produto{productsData?.meta.total !== 1 ? 's' : ''} encontrado{productsData?.meta.total !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden btn btn-outline"
              >
                <Filter className="w-4 h-4" />
                Filtros
              </button>
              <div className="hidden sm:flex items-center gap-2">
                <label className="text-sm text-gray-600">Ordenar:</label>
                <select
                  value={sortBy}
                  onChange={e => handleFilterChange({ sortBy: e.target.value })}
                  className="input py-2 w-auto"
                >
                  <option value="createdAt">Mais recentes</option>
                  <option value="price">Menor preço</option>
                  <option value="-price">Maior preço</option>
                  <option value="name">Nome (A-Z)</option>
                  <option value="-name">Nome (Z-A)</option>
                  <option value="viewCount">Mais visualizados</option>
                </select>
                <select
                  value={sortOrder}
                  onChange={e => handleFilterChange({ sortOrder: e.target.value as 'asc' | 'desc' })}
                  className="input py-2 w-auto"
                >
                  <option value="desc">Decrescente</option>
                  <option value="asc">Crescente</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-main py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={cn(
              'w-72 flex-shrink-0',
              sidebarOpen ? 'block' : 'hidden md:block'
            )}
          >
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div>
                <label htmlFor="search" className="label">Buscar</label>
                <input
                  id="search"
                  type="search"
                  value={filters.search}
                  onChange={e => handleFilterChange({ search: e.target.value })}
                  placeholder="Buscar produtos..."
                  className="input"
                />
              </div>

              {/* Categories */}
              {categories?.data?.length && (
                <div>
                  <label className="label">Categorias</label>
                  <div className="space-y-2">
                    {categories.data.filter(c => !c.parentId).map(category => (
                      <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={category.id}
                          checked={filters.categoryId === category.id}
                          onChange={e => handleFilterChange({ categoryId: e.target.value })}
                          className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700">{category.name}</span>
                        {category._count && (
                          <span className="ml-auto text-xs text-gray-400">{category._count.products}</span>
                        )}
                      </label>
                    ))}
                    {filters.categoryId && (
                      <button
                        onClick={() => handleFilterChange({ categoryId: null })}
                        className="text-sm text-primary-600 hover:text-primary-700"
                      >
                        Limpar categoria
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div>
                <label className="label">Preço</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Mín"
                    value={filters.minPrice || ''}
                    onChange={e => handleFilterChange({ minPrice: e.target.value ? parseFloat(e.target.value) : null })}
                    className="input w-full"
                    min="0"
                    step="0.01"
                  />
                  <span className="text-gray-400">–</span>
                  <input
                    type="number"
                    placeholder="Máx"
                    value={filters.maxPrice || ''}
                    onChange={e => handleFilterChange({ maxPrice: e.target.value ? parseFloat(e.target.value) : null })}
                    className="input w-full"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Stock */}
              <div>
                <label className="label">Disponibilidade</label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={e => handleFilterChange({ inStockOnly: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">Apenas em estoque</span>
                </label>
              </div>

              {/* Clear filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full btn btn-ghost text-red-600 hover:bg-red-50"
                >
                  <X className="w-4 h-4" />
                  Limpar todos os filtros
                </button>
              )}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1 min-w-0">
            {/* Mobile filter toggle */}
            <div className="md:hidden mb-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="btn btn-outline w-full"
              >
                <Filter className="w-4 h-4" />
                Filtros {hasActiveFilters && <span className="badge badge-primary">{Object.values(filters).filter(Boolean).length}</span>}
              </button>
            </div>

            {/* View toggle */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                Mostrando {((page - 1) * 12) + 1} a {Math.min(page * 12, productsData?.meta.total || 0)} de {productsData?.meta.total || 0} produtos
              </p>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                <button className="p-2 rounded transition-colors" aria-label="Grade">
                  <Grid className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 rounded transition-colors" aria-label="Lista">
                  <List className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Products */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="aspect-[4/3] bg-gray-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                      <div className="h-6 bg-gray-200 rounded w-1/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : productsData?.data.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 text-gray-300">
                  <Truck className="w-full h-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
                <p className="text-gray-500 mb-6">Tente ajustar seus filtros ou buscar por outro termo</p>
                <button onClick={clearFilters} className="btn btn-primary">
                  Limpar filtros
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {productsData.data.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {productsData.meta.totalPages > 1 && (
                  <nav className="mt-8 flex items-center justify-center gap-1" aria-label="Paginação">
                    <button
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                      className="btn btn-outline p-2"
                      aria-label="Página anterior"
                    >
                      <ChevronDown className="w-5 h-5 rotate-180" />
                    </button>
                    {Array.from({ length: productsData.meta.totalPages }, (_, i) => i + 1)
                      .filter(p => p === 1 || p === productsData.meta.totalPages || (p >= page - 1 && p <= page + 1))
                      .map((p, i, arr) => (
                        <button
                          key={p}
                          onClick={() => handlePageChange(p)}
                          className={cn(
                            'w-10 h-10 rounded-lg font-medium transition-colors',
                            p === page
                              ? 'bg-primary-600 text-white'
                              : 'text-gray-600 hover:bg-gray-100'
                          )}
                          aria-label={p === page ? `Página ${p}, atual` : `Página ${p}`}
                          aria-current={p === page ? 'page' : undefined}
                        >
                          {p}
                        </button>
                      ))}
                    <button
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === productsData.meta.totalPages}
                      className="btn btn-outline p-2"
                      aria-label="Próxima página"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Benefits bar */}
      <div className="mt-16 bg-white border-t border-gray-100 py-8">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary-600" />
              </div>
              <span className="font-medium text-gray-900">Frete Grátis</span>
              <span className="text-sm text-gray-500">Acima de R$ 299</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <span className="font-medium text-gray-900">Compra Segura</span>
              <span className="text-sm text-gray-500">Dados protegidos</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <RotateCcw className="w-6 h-6 text-primary-600" />
              </div>
              <span className="font-medium text-gray-900">Troca Fácil</span>
              <span className="text-sm text-gray-500">Até 30 dias</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}