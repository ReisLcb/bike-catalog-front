// ============================================================================
// CATEGORY PAGE
// ============================================================================

import { useParams, Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Grid, List, Filter, X, Package } from 'lucide-react';
import { useCategoryBySlug, useCategoryTree, useProducts } from '@/hooks/useCatalog';
import { ProductCard } from '@/components/product/ProductCard';
import { CategoryCard } from '@/components/category/CategoryCard';
import { useCatalogStore } from '@/store/catalogStore';
import { cn, formatCurrency } from '@/utils/helpers';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: categoryData } = useCategoryBySlug(slug || '');
  const category = categoryData?.data;

  const { data: categories } = useCategoryTree();
  const { sidebarOpen, setSidebarOpen, filters, setFilters, resetFilters } = useCatalogStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1');
  const sortBy = searchParams.get('sortBy') || 'createdAt';
  const sortOrder = searchParams.get('sortOrder') || 'desc';

  const { data: productsData, isLoading } = useProducts({
    page,
    limit: 12,
    categoryId: category?.id,
    sortBy,
    sortOrder: sortOrder as 'asc' | 'desc',
  });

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

  if (!category) {
    return (
      <div className="container-main py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Categoria não encontrada</h1>
        <p className="text-gray-500 mb-6">A categoria que você procura não existe.</p>
        <Link to="/catalogo" className="btn btn-primary">Ver todas as categorias</Link>
      </div>
    );
  }

  const subcategories = categories?.data.filter(c => c.parentId === category.id) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="container-main py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              {category.parentId && categories?.data.find(c => c.id === category.parentId) && (
                <Link
                  to={`/categoria/${categories.data.find(c => c.id === category.parentId)!.slug}`}
                  className="text-sm text-primary-600 hover:text-primary-700 mb-2 inline-block"
                >
                  ← {categories.data.find(c => c.id === category.parentId)!.name}
                </Link>
              )}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{category.name}</h1>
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

          {/* Subcategories */}
          {subcategories.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Subcategorias</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {subcategories.map(subcat => (
                  <CategoryCard key={subcat.id} category={subcat} variant="grid" />
                ))}
              </div>
            </div>
          )}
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
              {(filters.minPrice || filters.maxPrice || filters.inStockOnly) && (
                <button
                  onClick={() => {
                    handleFilterChange({ minPrice: null, maxPrice: null, inStockOnly: false });
                  }}
                  className="w-full btn btn-ghost text-red-600 hover:bg-red-50"
                >
                  <X className="w-4 h-4" />
                  Limpar filtros
                </button>
              )}
            </div>
          </aside>

          {/* Products */}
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
                  <Package className="w-full h-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto nesta categoria</h3>
                <p className="text-gray-500 mb-6">Tente ajustar os filtros ou volte mais tarde.</p>
                <Link to="/catalogo" className="btn btn-primary">Ver todo o catálogo</Link>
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