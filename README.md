# Bicicletaria Catalog - Frontend Público

Catálogo público da bicicletaria construído com React 18, TypeScript, Vite e Tailwind CSS.

## 🚀 Tecnologias

- **React** 18 + **TypeScript**
- **Vite** 5 (build + dev server)
- **Tailwind CSS** 3
- **TanStack Query** v5 (React Query)
- **Zustand** (estado global)
- **React Hook Form** + **Zod** (formulários)
- **Axios** (HTTP client)
- **Lucide React** (ícones)
- **React Router** v6

## 📦 Instalação

```bash
cd bicicletaria-frontend/catalog
npm install
```

## 🏃 Executando

```bash
# Desenvolvimento (hot reload)
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint

# Testes
npm run test
```

## ⚙️ Variáveis de Ambiente

Crie `.env` na raiz do catálogo:

```env
# URL da API (padrão: /api/v1)
VITE_API_URL=http://localhost:3000/api/v1
```

## 📁 Estrutura

```
src/
├── components/
│   ├── layout/
│   │   ├── Layout.tsx          # Layout principal
│   │   ├── Header.tsx          # Cabeçalho com navegação
│   │   └── Footer.tsx          # Rodapé
│   ├── product/
│   │   ├── ProductCard.tsx     # Card de produto (grid/lista)
│   │   └── ProductGallery.tsx  # Galeria de imagens
│   └── category/
│       └── CategoryCard.tsx    # Card de categoria
├── pages/
│   ├── HomePage.tsx            # Página inicial
│   ├── CatalogPage.tsx         # Catálogo com filtros
│   ├── CategoryPage.tsx        # Produtos por categoria
│   ├── ProductDetailPage.tsx   # Detalhes do produto
│   └── SearchPage.tsx          # Busca
├── hooks/
│   └── useCatalog.ts           # React Query hooks
├── services/
│   └── api.ts                  # Axios + métodos da API
├── store/
│   └── catalogStore.ts         # Zustand (carrinho, wishlist, recently viewed)
├── types/
│   └── index.ts                # Types TypeScript
├── utils/
│   └── helpers.ts              # Funções utilitárias
├── App.tsx
├── main.tsx
└── index.css
```

## 🔌 Integração com API

### Serviços Principais

```typescript
// api.ts - Instância Axios configurada
const api = new ApiService();

// Produtos (público)
api.getProducts(params)           // Lista com filtros
api.getProductBySlug(slug)        // Detalhes
api.getFeaturedProducts(limit)    // Destaques

// Categorias
api.getCategories(params)         // Lista
api.getCategoryTree()             // Árvore
api.getCategoryBySlug(slug)       // Por slug

// Configurações públicas
api.getStoreSettings()            # WhatsApp, endereço, horários

// Leads (contato)
api.createLead(data)              // Criar lead

// Autenticação (admin)
api.login(email, password)
api.register(data)
api.refreshToken(token)
api.changePassword(data)
```

### Hooks React Query

```typescript
// useCatalog.ts
useProducts(params)               // Produtos com cache
useProductBySlug(slug)            // Produto único
useFeaturedProducts(limit)        // Destaques
useCategories(params)             // Categorias
useCategoryTree()                 // Árvore
useCategoryBySlug(slug)           // Categoria
useStoreSettings()                // Configs da loja
useCreateLead()                   // Mutation lead
useLogin()                        // Mutation login
useRegister()                     // Mutation register
```

## 🛒 Funcionalidades do Catálogo

### Página Inicial (`/`)
- Banner principal com CTA
- Produtos em destaque (configuráveis)
- Categorias principais
- Seção de benefícios (frete, segurança, troca)
- Newsletter

### Catálogo (`/catalogo`)
- Grid responsivo de produtos
- **Filtros laterais**: busca, categoria, preço, disponibilidade, ordenação
- Paginação
- Estados de loading e vazio
- View toggle (grid/lista)

### Categoria (`/categoria/:slug`)
- Produtos filtrados por categoria
- Subcategorias no cabeçalho
- Mesmos filtros do catálogo

### Produto (`/produto/:slug`)
- Galeria de imagens (principal + thumbnails)
- Informações completas (nome, marca, preço, promoção, condição)
- Seletor de quantidade
- Badges (desconto, destaque, condição)
- **Botão WhatsApp** com mensagem pré-preenchida
- Descrição completa
- Especificações técnicas
- Produtos relacionados (futuro)

### Busca (`/busca?q=`)
- Busca por nome, marca, categoria
- Filtros laterais
- Destaque do termo buscado

## 🎨 Componentes Principais

### ProductCard
```tsx
<ProductCard 
  product={product} 
  variant="default" | "compact" | "featured"
  showQuickActions={true}
/>
```

### CategoryCard
```tsx
<CategoryCard 
  category={category} 
  variant="grid" | "list"
  showCount={true}
/>
```

### ProductGallery
```tsx
<ProductGallery 
  images={product.images}
  selectedIndex={0}
  onSelect={setIndex}
/>
```

## 🗂️ Estado Global (Zustand)

```typescript
// catalogStore.ts
interface CatalogState {
  // Carrinho
  cart: CartItem[];
  addToCart: (product, qty) => void;
  removeFromCart: (productId) => void;
  updateCartQuantity: (productId, qty) => void;
  clearCart: () => void;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId) => void;
  isInWishlist: (productId) => boolean;
  
  // Recentemente vistos
  recentlyViewed: Product[];
  addToRecentlyViewed: (product) => void;
  
  // Sidebar mobile
  sidebarOpen: boolean;
  setSidebarOpen: (open) => void;
  
  // Filtros
  filters: FilterState;
  setFilters: (filters) => void;
  resetFilters: () => void;
}
```

## 🎯 Integração WhatsApp

Cada produto tem botão WhatsApp que abre:
```
https://wa.me/5511999999999?text=Olá! Tenho interesse no produto [Nome], anunciado por [Preço]. Gostaria de saber mais informações sobre disponibilidade e condições de pagamento. Link: [URL do produto]
```

O número vem de `StoreSettings.whatsappNumber` via `api.getStoreSettings()`.

## 📱 Responsividade

- **Mobile First** com Tailwind
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- Sidebar mobile com overlay
- Grid fluido: 1 col (mobile) → 2 (sm) → 3 (lg) → 4 (xl)

## ♿ Acessibilidade

- Semantic HTML5
- ARIA labels em botões/icon buttons
- Focus visible states
- Alt text em imagens
- Contraste WCAG AA
- Navegação por teclado

## 🔧 Desenvolvimento

### Adicionando Nova Página
1. Criar componente em `src/pages/`
2. Adicionar rota em `App.tsx`
3. Criar hooks em `useCatalog.ts` se necessário
4. Adicionar tipos em `types/index.ts`

### Estilização
- Tailwind CSS classes utilitárias
- Componentes com `clsx` + `tailwind-merge` para condicionais
- CSS custom properties para cores da marca (via StoreSettings)

### Variáveis de Ambiente no Cliente
```typescript
// Apenas variáveis com prefixo VITE_ são expostas
import.meta.env.VITE_API_URL
```

## 📦 Build para Produção

```bash
npm run build
# Output: dist/
# Servir arquivos estáticos (nginx, Apache, Vercel, Netlify)
```

### Nginx Config
```nginx
server {
    listen 80;
    server_name bicicletaria.com;
    root /var/www/catalog/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 📄 Licença

Proprietário - Uso interno apenas.