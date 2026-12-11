// ============================================================================
// PRODUCT DETAIL PAGE
// ============================================================================

import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, Truck, Shield, RotateCcw, CheckCircle, Heart, ShoppingCart, MessageSquare, Share2, Minus, Plus, Truck as TruckIcon, Package, Wrench } from 'lucide-react';
import { useProductBySlug } from '@/hooks/useCatalog';
import { useCatalogStore } from '@/store/catalogStore';
import { cn, formatCurrency, calculateDiscount, getStockLabel, getConditionLabel, getWhatsAppUrl, getProductWhatsAppMessage, getImageUrl } from '@/utils/helpers';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: productData, isLoading } = useProductBySlug(slug || '');
  const product = productData?.data;

  const { addToCart, addToRecentlyViewed, toggleWishlist, isInWishlist } = useCatalogStore();
  const inWishlist = isInWishlist(product?.id || '');

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const primaryImages = product?.images.filter(img => img.isMain) || [];
  const otherImages = product?.images.filter(img => !img.isMain) || [];
  const allImages = [...primaryImages, ...otherImages];

  const stockLabel = product ? getStockLabel(product) : { label: '', class: '' };
  const conditionLabel = product ? getConditionLabel(product?.condition || 'NEW') : { label: '', class: '' };
  const hasDiscount = product && product.promotionalPrice && product.promotionalPrice < product.price;
  const discount = hasDiscount ? calculateDiscount(product.price, product.promotionalPrice || 0) : 0;

  const handleAddToCart = () => {
    if (product && stockLabel.label !== 'Fora de estoque') {
      addToCart(product, quantity);
      addToRecentlyViewed(product);
    }
  };

  const handleWhatsApp = () => {
    if (product) {
      const message = getProductWhatsAppMessage(product, 'Bicicletaria');
      window.open(getWhatsAppUrl('5511999999999', message), '_blank');
    }
  };

  const handleShare = async () => {
    if (product && navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `${product.name} - ${formatCurrency(product.promotionalPrice || product.price)}`,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div className="container-main py-12">
        <div className="animate-pulse space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-gray-200 rounded-xl" />
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-6 bg-gray-200 rounded w-1/2" />
              <div className="h-10 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-main py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Produto não encontrado</h1>
        <p className="text-gray-500 mb-6">O produto que você procura não existe ou foi removido.</p>
        <Link to="/catalogo" className="btn btn-primary">Voltar ao catálogo</Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-gray-100" aria-label="Navegação">
        <div className="container-main py-4">
          <ol className="flex items-center gap-2 text-sm">
            <li><Link to="/" className="text-gray-500 hover:text-gray-700">Início</Link></li>
            <li className="text-gray-400">/</li>
            <li><Link to="/catalogo" className="text-gray-500 hover:text-gray-700">Catálogo</Link></li>
            {product.category && (
              <>
                <li className="text-gray-400">/</li>
                <li><Link to={`/categoria/${product.category.slug}`} className="text-gray-500 hover:text-gray-700">{product.category.name}</Link></li>
              </>
            )}
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium truncate max-w-xs" aria-current="page">{product.name}</li>
          </ol>
        </div>
      </nav>

      <div className="container-main py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-50">
              {allImages.length > 0 ? (
                <img
                  src={getImageUrl(allImages[selectedImage]?.url)}
                  alt={allImages[selectedImage]?.alt || product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  <Package className="w-16 h-16" />
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {hasDiscount && (
                  <span className="bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-lg">
                    -{discount}% OFF
                  </span>
                )}
                {product.isFeatured && (
                  <span className="bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-lg">
                    Destaque
                  </span>
                )}
                {product.condition !== 'NEW' && (
                  <span className={cn('text-sm font-bold px-3 py-1 rounded-lg', conditionLabel.class)}>
                    {conditionLabel.label}
                  </span>
                )}
              </div>

              {/* Navigation */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage(prev => prev === 0 ? allImages.length - 1 : prev - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
                    aria-label="Imagem anterior"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>
                  <button
                    onClick={() => setSelectedImage(prev => prev === allImages.length - 1 ? 0 : prev + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
                    aria-label="Próxima imagem"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                  </button>
                </>
              )}

              {/* Stock overlay */}
              {stockLabel.label === 'Fora de estoque' && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-xl text-center max-w-md mx-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Package className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Indisponível no momento</h3>
                    <p className="text-gray-600">Este produto está fora de estoque. Cadastre-se para ser avisado quando voltar.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {allImages.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      'flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors',
                      index === selectedImage
                        ? 'border-primary-500'
                        : 'border-transparent hover:border-gray-200'
                    )}
                    aria-label={`Ver imagem ${index + 1}`}
                    aria-current={index === selectedImage ? 'true' : 'false'}
                  >
                    <img
                      src={getImageUrl(image.url)}
                      alt={image.alt || `${product.name} - imagem ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Brand */}
            <div className="flex flex-wrap items-center gap-2">
              {product.category && (
                <Link to={`/categoria/${product.category.slug}`} className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  {product.category.name}
                </Link>
              )}
              {product.brand && (
                <>
                  <span className="text-gray-300">/</span>
                  <span className="text-sm text-gray-500">{product.brand}</span>
                </>
              )}
              {product.sku && (
                <>
                  <span className="text-gray-300">/</span>
                  <span className="text-sm text-gray-400">SKU: {product.sku}</span>
                </>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-500">(0 avaliações)</span>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">Avaliar</button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 flex-wrap">
              <span className="text-3xl md:text-4xl font-bold text-gray-900">
                {formatCurrency(product.promotionalPrice || product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-gray-400 line-through">{formatCurrency(product.price)}</span>
                  <span className="bg-red-100 text-red-700 text-sm font-bold px-3 py-1 rounded-lg">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Installments */}
            <p className="text-sm text-gray-500">
              ou até <strong>12x de {formatCurrency((product.promotionalPrice || product.price) / 12)}</strong> sem juros
            </p>

            {/* Stock & Condition */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100">
              <span className={cn('badge', stockLabel.class)}>{stockLabel.label}</span>
              <span className={cn('badge', conditionLabel.class)}>{conditionLabel.label}</span>
            </div>

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-gray-600">{product.shortDescription}</p>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label htmlFor="quantity" className="label mb-0">Quantidade</label>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-50 transition-colors"
                  aria-label="Diminuir quantidade"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-5 h-5 text-gray-600" />
                </button>
                <input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center border-x border-gray-300 focus:outline-none"
                  min="1"
                  max={product.inventory?.quantity || 99}
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-gray-50 transition-colors"
                  aria-label="Aumentar quantidade"
                  disabled={product.inventory && quantity >= product.inventory.quantity}
                >
                  <Plus className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              {product.inventory && (
                <span className="text-sm text-gray-500">Disponível: {product.inventory.quantity}</span>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={stockLabel.label === 'Fora de estoque'}
                className="btn btn-primary flex-1 justify-center py-4 text-lg"
              >
                <ShoppingCart className="w-5 h-5" />
                {stockLabel.label === 'Fora de estoque' ? 'Indisponível' : 'Adicionar ao Carrinho'}
              </button>
              <button
                onClick={handleWhatsApp}
                className="btn btn-whatsapp flex-1 justify-center py-4 text-lg"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp
              </button>
            </div>

            {/* Secondary Actions */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleShare}
                className="btn btn-outline flex-1 sm:flex-none justify-center"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'btn btn-outline flex-1 sm:flex-none justify-center',
                  inWishlist && 'border-red-500 text-red-500 hover:bg-red-50'
                )}
              >
                <Heart className={cn('w-4 h-4', inWishlist && 'fill-current')} />
                {inWishlist ? 'Remover' : 'Favoritar'}
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <TruckIcon className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800 text-sm">Frete Grátis</p>
                  <p className="text-xs text-green-600">Acima de R$ 299</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-800 text-sm">Compra Segura</p>
                  <p className="text-xs text-blue-600">Seus dados protegidos</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <RotateCcw className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-purple-800 text-sm">Troca Fácil</p>
                  <p className="text-xs text-purple-600">Até 30 dias</p>
                </div>
              </div>
            </div>

            {/* Full Description */}
            {product.description && (
              <div className="pt-6 border-t border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Descrição Completa</h2>
                <div className="prose prose-gray max-w-none text-gray-600">
                  {product.description.split('\n').map((paragraph, i) => (
                    <p key={i} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="pt-6 border-t border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Especificações Técnicas</h2>
                <dl className="grid grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-sm text-gray-500">{key}</dt>
                      <dd className="text-sm font-medium text-gray-900">{String(value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Related Products */}
            {/* Could add related products section here */}
          </div>
        </div>
      </div>
    </article>
  );
}