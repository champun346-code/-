import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminLoginView } from './components/AdminLoginView';
import { AdminPanel } from './components/AdminPanel';
import { BrandValuesSection } from './components/BrandValuesSection';
import { CartWishlistDrawer, DrawerTab } from './components/CartWishlistDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ToastContainer } from './components/ToastContainer';
import {
  DEFAULT_ADMIN_AUTH,
  DEFAULT_STORE_INFO,
  INITIAL_PRODUCTS,
  STORAGE_KEYS,
} from './constants/initialData';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import {
  AdminAuthConfig,
  BackupPayload,
  CartItem,
  InquiryRecord,
  Product,
  ProductCategory,
  SortOption,
  StoreInfo,
  ToastItem,
} from './types/store';

type ViewMode = 'store' | 'admin-login' | 'admin';

export default function App() {
  const [products, setProducts] = useLocalStorageState<Product[]>(
    STORAGE_KEYS.PRODUCTS,
    INITIAL_PRODUCTS
  );
  const [storeInfo, setStoreInfo] = useLocalStorageState<StoreInfo>(
    STORAGE_KEYS.STORE_INFO,
    DEFAULT_STORE_INFO
  );
  const [adminAuth, setAdminAuth] = useLocalStorageState<AdminAuthConfig>(
    STORAGE_KEYS.ADMIN_AUTH,
    DEFAULT_ADMIN_AUTH
  );
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useLocalStorageState<boolean>(
    STORAGE_KEYS.ADMIN_SESSION,
    false
  );
  const [cart, setCart] = useLocalStorageState<CartItem[]>(STORAGE_KEYS.CART, []);
  const [wishlistIds, setWishlistIds] = useLocalStorageState<string[]>(STORAGE_KEYS.WISHLIST, []);
  const [inquiries, setInquiries] = useLocalStorageState<InquiryRecord[]>(
    STORAGE_KEYS.INQUIRIES,
    []
  );

  const [viewMode, setViewMode] = useState<ViewMode>('store');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('cart');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Keep document title synchronized with live brand name edits
  useEffect(() => {
    document.title = `${storeInfo.brandNameKo} (${storeInfo.brandNameEn}) — 1~7세 아동복 쇼핑몰`;
  }, [storeInfo.brandNameKo, storeInfo.brandNameEn]);

  const notify = useCallback(
    (message: string, type: ToastItem['type'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== '전체' && product.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q) ||
        product.sizeRange.toLowerCase().includes(q) ||
        product.colorway.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [products, selectedCategory, searchQuery, sortBy]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleToggleWishlist = (productId: string) => {
    const exists = wishlistIds.includes(productId);
    if (exists) {
      setWishlistIds((prev) => prev.filter((id) => id !== productId));
      notify('찜 목록에서 제외했습니다.', 'info');
    } else {
      setWishlistIds((prev) => [...prev, productId]);
      notify('찜 목록에 저장했습니다.', 'success');
    }
  };

  const handleAddToCart = (product: Product, size: string, quantity: number) => {
    if (product.status === '품절') {
      notify('품절된 상품은 장바구니에 담을 수 없습니다.', 'error');
      return;
    }
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id && i.size === size);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { productId: product.id, size, quantity }];
    });
    notify(`장바구니에 ‘${product.name}’을(를) 담았습니다.`, 'success');
  };

  const handleUpdateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
    notify('장바구니에서 상품을 삭제했습니다.', 'info');
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product, product.sizes[0] || product.sizeRange, 1);
    setDrawerTab('cart');
  };

  const handleSubmitInquiry = (inquiry: Omit<InquiryRecord, 'id' | 'createdAt'>) => {
    const newRecord: InquiryRecord = {
      ...inquiry,
      id: `inq-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newRecord, ...prev]);
    notify('상품 문의가 정상적으로 접수되었습니다.', 'success');
  };

  // Admin handlers
  const handleOpenAdmin = () => {
    setViewMode(isAdminLoggedIn ? 'admin' : 'admin-login');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAdminLogin = (id: string, password: string): boolean => {
    if (id === adminAuth.id && password === adminAuth.password) {
      setIsAdminLoggedIn(true);
      setViewMode('admin');
      notify('관리자 모드로 로그인되었습니다.', 'success');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setViewMode('store');
    notify('관리자 로그아웃되었습니다.', 'info');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSaveProduct = (product: Product, isNew: boolean) => {
    if (!isAdminLoggedIn) return;
    if (isNew) {
      setProducts((prev) => [product, ...prev]);
      notify(`‘${product.name}’ 상품이 등록되었습니다.`, 'success');
    } else {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      notify(`‘${product.name}’ 상품 정보가 저장되었습니다.`, 'success');
    }
  };

  const handleToggleProductStatus = (productId: string) => {
    if (!isAdminLoggedIn) return;
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    const nextStatus = target.status === '판매중' ? '품절' : '판매중';
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, status: nextStatus } : p))
    );
    notify(`‘${target.name}’ 상태를 ${nextStatus}(으)로 변경했습니다.`, 'success');
  };

  const handleDeleteProduct = (productId: string) => {
    if (!isAdminLoggedIn) return;
    const target = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    notify(`‘${target?.name ?? '상품'}’이(가) 삭제되었습니다.`, 'info');
  };

  const handleSaveStoreInfo = (info: StoreInfo) => {
    if (!isAdminLoggedIn) return;
    setStoreInfo(info);
    notify('업체 기본정보가 저장되어 쇼핑몰에 반영되었습니다.', 'success');
  };

  const handleUpdateAdminAuth = (next: AdminAuthConfig) => {
    if (!isAdminLoggedIn) return;
    setAdminAuth(next);
    notify('관리자 계정 정보가 변경되었습니다.', 'success');
  };

  const handleImportBackup = (payload: BackupPayload) => {
    if (!isAdminLoggedIn) return;
    setProducts(payload.products);
    if (payload.storeInfo) {
      setStoreInfo(payload.storeInfo);
    }
    if (Array.isArray(payload.inquiries)) {
      setInquiries(payload.inquiries);
    }
    notify(`백업 복원 완료 (${payload.products.length}개 상품 반영).`, 'success');
  };

  const handleResetSampleData = () => {
    if (!isAdminLoggedIn) return;
    setProducts(INITIAL_PRODUCTS);
    notify('초기 샘플 20개 상품 데이터로 복원되었습니다.', 'success');
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (viewMode === 'admin-login' && !isAdminLoggedIn) {
    return (
      <>
        <AdminLoginView
          storeInfo={storeInfo}
          onLogin={handleAdminLogin}
          onBackToStore={() => setViewMode('store')}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  if (viewMode === 'admin' && isAdminLoggedIn) {
    return (
      <>
        <AdminPanel
          products={products}
          storeInfo={storeInfo}
          adminAuth={adminAuth}
          inquiries={inquiries}
          onSaveProduct={handleSaveProduct}
          onToggleProductStatus={handleToggleProductStatus}
          onDeleteProduct={handleDeleteProduct}
          onSaveStoreInfo={handleSaveStoreInfo}
          onUpdateAdminAuth={handleUpdateAdminAuth}
          onImportBackup={handleImportBackup}
          onResetSampleData={handleResetSampleData}
          onClearInquiries={() => {
            setInquiries([]);
            notify('문의 내역을 비웠습니다.', 'info');
          }}
          onLogout={handleAdminLogout}
          onGoToStore={() => {
            setViewMode('store');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onNotify={notify}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2C2A29]">
      <Header
        storeInfo={storeInfo}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => {
          setDrawerTab('cart');
          setDrawerOpen(true);
        }}
        onOpenWishlist={() => {
          setDrawerTab('wishlist');
          setDrawerOpen(true);
        }}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdmin={handleOpenAdmin}
        onGoHome={() => {
          setSelectedCategory('전체');
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1 pt-16">
        <HeroSection
          storeInfo={storeInfo}
          onExploreCatalog={() => scrollToSection('catalog')}
          onOpenInquiry={() => scrollToSection('contact')}
        />

        <BrandValuesSection />

        <ProductCatalog
          products={filteredProducts}
          allCount={products.length}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={(p) => setSelectedProductId(p.id)}
        />
      </main>

      <Footer
        storeInfo={storeInfo}
        onOpenAdmin={handleOpenAdmin}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWished={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProductId(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onSubmitInquiry={handleSubmitInquiry}
      />

      <CartWishlistDrawer
        open={drawerOpen}
        activeTab={drawerTab}
        onTabChange={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        products={products}
        cart={cart}
        wishlistIds={wishlistIds}
        storeInfo={storeInfo}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveCartItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onToggleWishlist={handleToggleWishlist}
        onMoveWishlistToCart={handleMoveWishlistToCart}
        onSelectProduct={(p) => setSelectedProductId(p.id)}
        onOrderComplete={(msg) => notify(msg, 'success')}
      />

      <ScrollToTopButton />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
