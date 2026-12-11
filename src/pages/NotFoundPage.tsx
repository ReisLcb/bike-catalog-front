// ============================================================================
// NOT FOUND PAGE
// ============================================================================

import { Link } from 'react-router-dom';
import { Home, Search, Truck, RotateCcw, Shield } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 mx-auto mb-8 bg-primary-100 rounded-full flex items-center justify-center">
          <Search className="w-12 h-12 text-primary-600" />
        </div>
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Página não encontrada</h2>
        <p className="text-gray-500 mb-8">
          Desculpe, a página que você procura não existe ou foi movida.
          Verifique o endereço ou use a navegação abaixo.
        </p>
        <div className="space-y-3">
          <Link to="/" className="btn btn-primary w-full justify-center">
            <Home className="w-4 h-4" />
            Voltar ao início
          </Link>
          <Link to="/catalogo" className="btn btn-outline w-full justify-center">
            <Search className="w-4 h-4" />
            Ver catálogo
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-white rounded-xl border border-gray-100">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Truck className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-sm font-medium text-gray-900">Frete Grátis</p>
            <p className="text-xs text-gray-500">Acima de R$ 299</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-100">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Shield className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-sm font-medium text-gray-900">Compra Segura</p>
            <p className="text-xs text-gray-500">Dados protegidos</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-100">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <RotateCcw className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-sm font-medium text-gray-900">Troca Fácil</p>
            <p className="text-xs text-gray-500">Até 30 dias</p>
          </div>
        </div>
      </div>
    </div>
  );
}