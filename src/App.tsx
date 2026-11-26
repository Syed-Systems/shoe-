import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS } from './data/catalog';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import {
  addItemToCart,
  filterProducts,
  removeCartItem,
  updateCartItemQuantity,
  type BrandId,
  type CartItem,
  type CategoryId,
  type NavSection,
  type Product,
  type SortOption,
} from './lib/storeLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TopBrandsStrip } from './components/TopBrandsStrip';
import { CategoryStrip } from './components/CategoryStrip';
import { ProductCatalog } from './components/ProductCatalog';
import { SummerSaleBanner } from './components/SummerSaleBanner';
import { TrustStrip } from './components/TrustStrip';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, type CompletedOrder } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { InfoModal, type InfoModalTopic } from './components/InfoModal';
import { ToastStack, type ToastNotice } from './components/ToastStack';

const STORAGE_CART_KEY = 'solex_cart_v1';
const STORAGE_WISHLIST_KEY = 'solex_wishlist_v1';
const STORAGE_ORDERS_KEY = 'solex_orders_v1';

const DEFAULT_CART: CartItem[] = [
  { productId: 'nike-air-force-1-07', size: 10, quantity: 1 },
  { productId: 'vans-old-skool', size: 9.5, quantity: 1 },
];

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [navSection, setNavSection] = useState<NavSection>('home');
  const [selectedBrand, setSelectedBrand] = useState<BrandId | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showAll, setShowAll] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadStorage<CartItem[]>(STORAGE_CART_KEY, DEFAULT_CART)
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadStorage<string[]>(STORAGE_WISHLIST_KEY, [])
  );
  const [orders, setOrders] = useState<CompletedOrder[]>(() =>
    loadStorage<CompletedOrder[]>(STORAGE_ORDERS_KEY, [])
  );

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic | null>(null);

  const [toast, setToast] = useState<ToastNotice | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (notice: Omit<ToastNotice, 'id'>) => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ ...notice, id: Date.now() });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 2800);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const hasDrawerOpen = isCartOpen || isWishlistOpen;
  const hasOpenOverlay =
    Boolean(activeProduct) ||
    hasDrawerOpen ||
    isSearchOpen ||
    Boolean(infoTopic);

  const { scrollTo } = useSmoothScroll(hasOpenOverlay);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_WISHLIST_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders]);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        navSection,
        brand: selectedBrand,
        category: selectedCategory,
        searchQuery,
        sortBy,
        showAll,
      }),
    [navSection, selectedBrand, selectedCategory, searchQuery, sortBy, showAll]
  );

  // Refresh GSAP ScrollTrigger positions when catalog height changes
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [filteredProducts.length, showAll]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const handleSelectNav = (section: NavSection) => {
    setNavSection(section);
    setSelectedBrand(null);
    setSelectedCategory(null);
    setSearchQuery('');
    if (section === 'home') {
      setShowAll(false);
      scrollTo(0, 0);
    } else if (section === 'brands') {
      setShowAll(true);
      scrollTo('#brands', -100);
    } else {
      setShowAll(section === 'shop');
      scrollTo('#catalog', -105);
    }
  };

  const handleSelectBrand = (brand: BrandId | null) => {
    setSelectedBrand(brand);
    if (brand) {
      scrollTo('#catalog', -105);
    }
  };

  const handleSelectCategory = (category: CategoryId | null) => {
    setSelectedCategory(category);
    if (category) {
      scrollTo('#catalog', -105);
    }
  };

  const handleResetFilters = () => {
    setNavSection('home');
    setSelectedBrand(null);
    setSelectedCategory(null);
    setSearchQuery('');
    setSortBy('featured');
    setShowAll(false);
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const isCurrentlySaved = wishlistIds.includes(productId);
    setWishlistIds((prev) =>
      isCurrentlySaved
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    if (product) {
      showToast({
        title: isCurrentlySaved ? 'Removed from Wishlist' : 'Saved to Wishlist',
        subtitle: product.name,
        icon: 'heart',
        actionLabel: isCurrentlySaved ? undefined : 'View',
        onAction: isCurrentlySaved ? undefined : () => setIsWishlistOpen(true),
      });
    }
  };

  const handleAddToCart = (productId: string, size: number) => {
    setCartItems((prev) => addItemToCart(prev, productId, size, 1));
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      showToast({
        title: 'Added to Shopping Bag',
        subtitle: `${product.name} · US ${size}`,
        icon: 'bag',
        actionLabel: 'View Bag',
        onAction: () => {
          setActiveProduct(null);
          setIsCartOpen(true);
        },
      });
    }
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize =
      product.sizes[Math.floor(product.sizes.length / 2)] ??
      product.sizes[0] ??
      9;
    handleAddToCart(product.id, defaultSize);
  };

  const handleInspectProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) {
      setActiveProduct(found);
    }
  };

  const handleOrderCompleted = (order: CompletedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-canvas text-ink">
        <Navbar
          activeNav={navSection}
          onSelectNav={handleSelectNav}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAccount={() => setInfoTopic('account')}
        />

        {/* Apple / Vaul background depth scale when side sheets open */}
        <div
          className="flex-1 flex flex-col origin-top transition-transform duration-[420ms] ease-[var(--ease-drawer)] will-change-transform"
          style={{
            transform: hasDrawerOpen ? 'scale(0.988)' : 'scale(1)',
          }}
        >
          <main className="flex-1">
            <HeroSection
              onShopNow={() => {
                setNavSection('shop');
                setShowAll(true);
                scrollTo('#catalog', -105);
              }}
              onExploreBrands={() => scrollTo('#brands', -105)}
              onInspectProduct={handleInspectProductById}
            />

            <TopBrandsStrip
              selectedBrand={selectedBrand}
              onSelectBrand={handleSelectBrand}
              onViewAll={() => {
                setSelectedBrand(null);
                setSelectedCategory(null);
                setNavSection('shop');
                setShowAll(true);
                scrollTo('#catalog', -105);
              }}
            />

            <CategoryStrip
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
            />

            <ProductCatalog
              products={filteredProducts}
              navSection={navSection}
              selectedBrand={selectedBrand}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              showAll={showAll}
              sortBy={sortBy}
              wishlistIds={wishlistIds}
              onToggleViewAll={() => setShowAll((prev) => !prev)}
              onChangeSort={setSortBy}
              onResetFilters={handleResetFilters}
              onSelectProduct={setActiveProduct}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={handleQuickAdd}
            />

            <SummerSaleBanner
              onShopSale={() => {
                setNavSection('sale');
                setSelectedBrand(null);
                setSelectedCategory(null);
                setSearchQuery('');
                scrollTo('#catalog', -105);
              }}
            />

            <TrustStrip />
          </main>

          <Footer
            onSelectNav={handleSelectNav}
            onOpenInfo={(topic) => setInfoTopic(topic)}
          />
        </div>

        {/* Interactive Fluid Modals & Drawers */}
        <ProductDetailModal
          product={activeProduct}
          isWishlisted={
            activeProduct ? wishlistIds.includes(activeProduct.id) : false
          }
          onClose={() => setActiveProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onOpenSizeGuide={() => setInfoTopic('size-guide')}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          products={PRODUCTS}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={(productId, size, delta) =>
            setCartItems((prev) =>
              updateCartItemQuantity(prev, productId, size, delta)
            )
          }
          onRemoveItem={(productId, size) =>
            setCartItems((prev) => removeCartItem(prev, productId, size))
          }
          onOrderCompleted={handleOrderCompleted}
        />

        <WishlistDrawer
          isOpen={isWishlistOpen}
          products={wishlistProducts}
          onClose={() => setIsWishlistOpen(false)}
          onRemove={handleToggleWishlist}
          onMoveToBag={(product) => {
            handleToggleWishlist(product.id);
            handleQuickAdd(product);
            setIsWishlistOpen(false);
            setIsCartOpen(true);
          }}
          onInspectProduct={setActiveProduct}
        />

        <SearchModal
          isOpen={isSearchOpen}
          query={searchQuery}
          products={PRODUCTS}
          onChangeQuery={setSearchQuery}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={setActiveProduct}
          onApplyToCatalog={() => {
            setIsSearchOpen(false);
            scrollTo('#catalog', -105);
          }}
        />

        <InfoModal
          topic={infoTopic}
          orders={orders}
          onClose={() => setInfoTopic(null)}
        />

        <ToastStack toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
