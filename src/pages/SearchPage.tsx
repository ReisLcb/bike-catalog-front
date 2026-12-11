// ============================================================================
// SEARCH PAGE
// ============================================================================

import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, Filter, ChevronLeft, ChevronRight, Grid, List, Clock } from 'lucide-react';
import { useProducts, useCategoryTree } from '@/hooks/useCatalog';
import { ProductCard } from '@/components/product/ProductCard';
import { useCatalogStore } from '@/store/catalogStore';
import { cn, formatCurrency, getWhatsAppUrl, getProductWhatsAppMessage } from '@/utils/helpers';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { sidebarOpen, setSidebarOpen, filters, setFilters, resetFilters } = useCatalogStore();

  const query = searchParams.get('q') || '';
  const page = parseInt(searchParams.get('page') || '1');
  const sortBy = searchParams.get('sortBy') || 'createdAt';
  const sortOrder = searchParams.get('sortOrder') || 'desc';
  const categoryId = searchParams.get('categoryId');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const inStock = searchParams.get('inStock') === 'true';

  const { data: productsData, isLoading } = useProducts({
    page,
    limit: 12,
    search: query || undefined,
    categoryId: categoryId || undefined,
    sortBy,
    sortOrder: sortOrder as 'asc' | 'desc',
    minPrice: minPrice ? parseFloat(minPrice) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    inStock: inStock || undefined,
  });

  const { data: categories } = useCategoryTree();

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters(newFilters);
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value === null || value === '' || value === false) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });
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
    if (query) params.set('q', query);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="container-main py-8 md:py-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Search className="w-8 h-8 text-primary-600" />
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Busca</h1>
            </div>
            {query && (
              <p className="text-gray-600 mb-6">
                {productsData?.meta.total || 0} resultado{productsData?.meta.total !== 1 ? 's' : ''} para <strong className="text-gray-900">"{query}"</strong>
              </p>
            )}
            <form onSubmit={e => e.preventDefault()} className="flex gap-3 max-w-xl mx-auto">
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Buscar produtos, marcas, categorias..."
                className="input flex-1 text-lg py-3"
                autoFocus
              />
              <button type="submit" className="btn btn-primary px-6 py-3 whitespace-nowrap">
                <Search className="w-5 h-5" />
                Buscar
              </button>
            </form>
          </div>
        </div>
      </header>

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
              {(filters.categoryId || filters.minPrice || filters.maxPrice || filters.inStockOnly) && (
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

          {/* Results */}
          <div className="flex-1 min-w-0">
            <div className="md:hidden mb-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="btn btn-outline w-full"
              >
                <Filter className="w-4 h-4" />
                Filtros
              </button>
            </div>

            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                {query
                  ? `Mostrando ${((page - 1) * 12) + 1} a ${Math.min(page * 12, productsData?.meta.total || 0)} de ${productsData?.meta.total || 0} resultados para "${query}"`
                  : 'Digite um termo de busca acima'
                }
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

            {!query ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 text-gray-300">
                  <Search className="w-full h-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Digite algo para buscar</h3>
                <p className="text-gray-500">Use a barra de busca acima para encontrar produtos.</p>
              </div>
            ) : isLoading ? (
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
                  <Search className="w-full h-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum resultado encontrado</h3>
                <p className="text-gray-500 mb-6">Não encontramos produtos para "<strong>{query}</strong>".</p>
                <div className="space-y-3">
                  <button onClick={clearFilters} className="btn btn-outline">
                    <X className="w-4 h-4" />
                    Limpar filtros
                  </button>
                  <Link to="/catalogo" className="btn btn-primary">
                    Ver todo o catálogo
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {productsData.data.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {productsData.meta.totalPages > 1 && (
                  <nav className="mt-8 flex items-center justify-center gap-1" aria-label="Paginação">
                    <button
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                      className="btn btn-outline p-2"
                      aria-label="Página anterior"
                    >
                      <ChevronLeft className="w-5 h-5" />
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
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}