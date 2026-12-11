// ============================================================================
// LAYOUT COMPONENT
// ============================================================================

import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Heart, Search, Truck, Shield, RotateCcw, Phone, MessageSquare } from 'lucide-react';
import { useCatalogStore } from '@/store/catalogStore';
import { cn } from '@/utils/helpers';

export function Layout() {
  const location = useLocation();
  const { cart, wishlist, sidebarOpen, toggleSidebar, getCartItemCount } = useCatalogStore();
  const cartCount = getCartItemCount();

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className={cn('sticky top-0 z-50 bg-white border-b border-gray-100', isHome && 'bg-transparent')}>
        {/* Top bar */}
        <div className="hidden md:flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-100">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Truck className="w-4 h-4" />
              Frete grátis acima de R$ 299
            </span>
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              Compra segura
            </span>
            <span className="flex items-center gap-1">
              <RotateCcw className="w-4 h-4" />
              Troca fácil em 30 dias
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href="tel:+5511999999999" className="flex items-center gap-1 hover:text-primary-600 transition-colors">
              <Phone className="w-4 h-4" />
              (11) 99999-9999
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener" className="flex items-center gap-1 hover:text-green-600 transition-colors">
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Main header */}
        <nav className="container-main flex items-center justify-between h-16 md:h-20" aria-label="Navegação principal">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" aria-label="Bicicletaria - Página inicial">
            <svg className="w-8 h-8 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="6" cy="18" r="2" />
              <circle cx="18" cy="18" r="2" />
              <path d="M4 18h16M8 18V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v10" />
            </svg>
            <span className="text-xl font-bold text-gray-900 hidden sm:block">Bicicletaria</span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex-1 max-w-xl mx-8">
            <Link to="/catalogo/busca" className="w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Buscar bicicletas, peças, acessórios..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-colors"
                  readOnly
                  aria-label="Buscar produtos"
                />
              </div>
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Wishlist */}
            <Link to="/favoritos" className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition-colors" aria-label={`Favoritos (${wishlist.length})`}>
              <Heart className={cn('w-5 h-5', wishlist.length > 0 && 'fill-current text-red-500')} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full flex items-center justify-center">
                  {wishlist.length > 9 ? '9+' : wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/carrinho" className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition-colors" aria-label={`Carrinho (${cartCount} itens)`}>
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 text-xs font-bold text-white bg-primary-600 rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={toggleSidebar}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={toggleSidebar} aria-hidden="true" />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl transform transition-transform duration-300 md:hidden',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Menu lateral"
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Menu</h3>
          </div>
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <Link to="/catalogo" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors" onClick={toggleSidebar}>
              <ShoppingCart className="w-5 h-5" />
              Catálogo
            </Link>
            <Link to="/favoritos" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors" onClick={toggleSidebar}>
              <Heart className="w-5 h-5" />
              Favoritos
            </Link>
            <Link to="/carrinho" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors" onClick={toggleSidebar}>
              <ShoppingCart className="w-5 h-5" />
              Carrinho
            </Link>
          </nav>
          <div className="p-4 border-t border-gray-100">
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener" className="btn btn-whatsapp w-full justify-center" onClick={toggleSidebar}>
              <MessageSquare className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1" id="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4" aria-label="Bicicletaria - Página inicial">
                <svg className="w-8 h-8 text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="6" cy="18" r="2" />
                  <circle cx="18" cy="18" r="2" />
                  <path d="M4 18h16M8 18V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v10" />
                </svg>
                <span className="text-xl font-bold text-white">Bicicletaria</span>
              </Link>
              <p className="text-sm text-gray-400">Sua bicicletaria online. Qualidade, variedade e o melhor atendimento.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/catalogo" className="hover:text-white transition-colors">Catálogo</Link></li>
                <li><Link to="/catalogo/busca" className="hover:text-white transition-colors">Busca</Link></li>
                <li><Link to="/favoritos" className="hover:text-white transition-colors">Favoritos</Link></li>
                <li><Link to="/carrinho" className="hover:text-white transition-colors">Carrinho</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Ajuda</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Perguntas frequentes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de trocas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Formas de pagamento</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Entrega</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+5511999999999" className="hover:text-white transition-colors">(11) 99999-9999</a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  <a href="https://wa.me/5511999999999" target="_blank" rel="noopener" className="hover:text-white transition-colors">WhatsApp</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>📧</span>
                  <a href="mailto:contato@bicicletaria.com" className="hover:text-white transition-colors">contato@bicicletaria.com</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">© 2024 Bicicletaria. Todos os direitos reservados.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">📷</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">📘</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube">▶️</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}