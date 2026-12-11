// ============================================================================
// HOME PAGE
// ============================================================================

import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RotateCcw, Star, Zap, Heart, Search } from 'lucide-react';
import { useFeaturedProducts, useCategoryTree } from '@/hooks/useCatalog';
import { ProductCard } from '@/components/product/ProductCard';
import { CategoryCard } from '@/components/category/CategoryCard';
import { cn, getWhatsAppUrl, getProductWhatsAppMessage } from '@/utils/helpers';

export function HomePage() {
  const { data: featuredProducts } = useFeaturedProducts(8);
  const { data: categories } = useCategoryTree();

  const features = [
    { icon: Truck, title: 'Frete Grátis', description: 'Acima de R$ 299 para todo Brasil' },
    { icon: Shield, title: 'Compra Segura', description: 'Seus dados protegidos com criptografia' },
    { icon: RotateCcw, title: 'Troca Fácil', description: 'Até 30 dias para trocar ou devolver' },
    { icon: Star, title: 'Garantia Estendida', description: 'Até 2 anos de garantia em bikes' },
  ];

  const whatsappMessage = `Olá! Gostaria de conhecer mais sobre a Bicicletaria e seus produtos.`;

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-6 backdrop-blur">
              <Zap className="w-4 h-4" />
              Novidades da semana com até <span className="font-bold">40% OFF</span>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
              Sua bicicleta perfeita{' '}
              <span className="text-yellow-300">está aqui</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
              A maior variedade de bicicletas, peças e acessórios com os melhores preços.
              Entrega rápida, pagamento facilitado e suporte especializado.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/catalogo"
                className="btn bg-white text-primary-700 hover:bg-white/90 px-8 py-3 text-lg gap-2"
              >
                Ver Catálogo
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={getWhatsAppUrl('5511999999999', whatsappMessage)}
                target="_blank"
                rel="noopener"
                className="btn btn-whatsapp border-2 border-white text-white hover:bg-white/10 px-8 py-3 text-lg gap-2"
              >
                <Heart className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Decorative bike illustration */}
        <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-10 md:opacity-20" aria-hidden="true">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <circle cx="80" cy="220" r="25" fill="currentColor" />
            <circle cx="320" cy="220" r="25" fill="currentColor" />
            <path d="M60 220h280M100 220V120a30 30 0 0 1 30-30h100a30 30 0 0 1 30 30v100" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-14 h-14 mx-auto mb-4 bg-primary-100 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories?.data?.length && (
        <section className="py-16 bg-gray-50">
          <div className="container-main">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Categorias</h2>
                <p className="text-gray-600 mt-1">Encontre o que você precisa</p>
              </div>
              <Link to="/catalogo" className="btn btn-outline hidden sm:flex">
                Ver todas <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.data.slice(0, 8).map(category => (
                <CategoryCard key={category.id} category={category} variant="grid" />
              ))}
            </div>
            <div className="text-center mt-8 md:hidden">
              <Link to="/catalogo" className="btn btn-outline">Ver todas as categorias</Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts?.data?.length && (
        <section className="py-16 bg-white">
          <div className="container-main">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Destaques da Semana</h2>
                <p className="text-gray-600 mt-1">Produtos mais procurados com preços especiais</p>
              </div>
              <Link to="/catalogo" className="btn btn-outline">
                Ver todos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.data.slice(0, 8).map(product => (
                <ProductCard key={product.id} product={product} variant="default" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Não encontrou o que procura?</h2>
            <p className="text-gray-400 mb-8">Nossa equipe especializada pode ajudar você a encontrar a bicicleta perfeita para seu estilo.</p>
            <a
              href={getWhatsAppUrl('5511999999999', 'Olá! Gostaria de ajuda para escolher a bicicleta ideal para mim.')}
              target="_blank"
              rel="noopener"
              className="btn btn-whatsapp px-8 py-3 text-lg gap-2 inline-flex"
            >
              <Search className="w-5 h-5" />
              Falar com Especialista
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-main">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Receba novidades e ofertas</h2>
            <p className="text-gray-600 mb-6">Cadastre-se e ganhe 10% de desconto na primeira compra.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="input flex-1"
                required
              />
              <button type="submit" className="btn btn-primary whitespace-nowrap">
                Cadastrar
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-3">Respeitamos sua privacidade. Sem spam.</p>
          </div>
        </div>
      </section>
    </div>
  );
}