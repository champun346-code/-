import React, { useEffect, useState } from 'react';
import { CheckCircle2, Heart, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatKRW } from '../constants/initialData';
import { CartItem, Product, StoreInfo } from '../types/store';
import { GarmentArtwork } from './GarmentArtwork';

export type DrawerTab = 'cart' | 'wishlist';

interface CartWishlistDrawerProps {
  open: boolean;
  activeTab: DrawerTab;
  onTabChange: (tab: DrawerTab) => void;
  onClose: () => void;
  products: Product[];
  cart: CartItem[];
  wishlistIds: string[];
  storeInfo: StoreInfo;
  onUpdateCartQty: (productId: string, size: string, delta: number) => void;
  onRemoveCartItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  onToggleWishlist: (productId: string) => void;
  onMoveWishlistToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onOrderComplete: (summaryText: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 70000;
const SHIPPING_FEE = 3000;

export const CartWishlistDrawer: React.FC<CartWishlistDrawerProps> = ({
  open,
  activeTab,
  onTabChange,
  onClose,
  products,
  cart,
  wishlistIds,
  storeInfo,
  onUpdateCartQty,
  onRemoveCartItem,
  onClearCart,
  onToggleWishlist,
  onMoveWishlistToCart,
  onSelectProduct,
  onOrderComplete,
}) => {
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setOrderDone(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const cartEntries = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean) as Array<CartItem & { product: Product }>;

  const wishlistProducts = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const subtotal = cartEntries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const totalQty = cartEntries.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutRequest = () => {
    if (cartEntries.length === 0) return;
    onOrderComplete(`총 ${totalQty}개 상품 (${formatKRW(total)}) 주문 상담이 접수되었습니다.`);
    onClearCart();
    setOrderDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2C2A29]/45 backdrop-blur-[1px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="장바구니 및 찜 목록"
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF8F5] shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Tabs */}
        <div className="px-5 pt-4 pb-3 border-b border-[#2C2A29]/10 bg-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-[#F2ECE4] p-1 rounded-md">
            <button
              type="button"
              onClick={() => {
                setOrderDone(false);
                onTabChange('cart');
              }}
              className={`px-3.5 h-8 rounded text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'cart'
                  ? 'bg-white text-[#2C2A29] shadow-xs'
                  : 'text-[#6E6A66] hover:text-[#2C2A29]'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              장바구니 ({totalQty})
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderDone(false);
                onTabChange('wishlist');
              }}
              className={`px-3.5 h-8 rounded text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'wishlist'
                  ? 'bg-white text-[#2C2A29] shadow-xs'
                  : 'text-[#6E6A66] hover:text-[#2C2A29]'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              찜 목록 ({wishlistProducts.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#2C2A29] hover:bg-[#2C2A29]/6 cursor-pointer"
            aria-label="드로어 닫기"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {activeTab === 'cart' ? (
            orderDone ? (
              <div className="h-full flex flex-col items-center justify-center text-center px-4">
                <CheckCircle2 className="w-12 h-12 text-[#7E9181] mb-4" strokeWidth={1.6} />
                <h3 className="text-[18px] font-bold text-[#2C2A29] mb-2">
                  주문 상담 요청이 접수되었습니다
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#6E6A66] mb-6">
                  재고 확인 및 배송 안내는 {storeInfo.phone} 유선 상담으로도 빠르게 도와드립니다.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-6 rounded-md bg-[#2C2A29] text-[#FAF8F5] text-[13.5px] font-medium cursor-pointer"
                >
                  쇼핑 계속하기
                </button>
              </div>
            ) : cartEntries.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center px-4">
                <ShoppingBag className="w-10 h-10 text-[#B5AFA9] mb-3" strokeWidth={1.4} />
                <p className="text-[15px] font-medium text-[#2C2A29] mb-1">
                  장바구니가 비어 있습니다
                </p>
                <p className="text-[13px] text-[#7A746E]">
                  마음에 드는 아이 옷을 담아 보세요.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Free Shipping Progress */}
                <div className="p-3.5 rounded-md bg-white border border-[#2C2A29]/8">
                  <p className="text-[12.5px] text-[#4E4944] mb-2">
                    {remainingForFree === 0 ? (
                      <strong className="text-[#5F7362] font-semibold">무료배송 혜택을 받으실 수 있습니다.</strong>
                    ) : (
                      <>
                        <strong className="font-semibold text-[#C97A63] tabular-nums">
                          {formatKRW(remainingForFree)}
                        </strong>{' '}
                        더 담으시면 무료배송입니다.
                      </>
                    )}
                  </p>
                  <div className="h-1.5 rounded-full bg-[#EFEAE2] overflow-hidden">
                    <div
                      className="h-full bg-[#7E9181] transition-all duration-300"
                      style={{
                        width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {cartEntries.map(({ productId, size, quantity, product }) => (
                  <div
                    key={`${productId}-${size}`}
                    className="flex gap-3.5 p-3 rounded-lg bg-white border border-[#2C2A29]/8"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="w-20 h-24 rounded overflow-hidden shrink-0 bg-[#F2ECE4] cursor-pointer"
                    >
                      <GarmentArtwork
                        artConfig={product.artConfig}
                        imageUrl={product.imageUrl}
                        alt={product.name}
                      />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[14px] font-semibold text-[#2C2A29] leading-[1.35] truncate">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveCartItem(productId, size)}
                          className="text-[#9A948E] hover:text-[#B94A38] p-0.5 cursor-pointer shrink-0"
                          aria-label={`${product.name} 삭제`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#7A746E] mt-0.5">
                        {size} · {product.colorway}
                      </p>
                      <div className="mt-auto pt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#2C2A29]/15 rounded bg-[#FAF8F5]">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(productId, size, -1)}
                            className="w-7 h-7 inline-flex items-center justify-center text-[#2C2A29] cursor-pointer"
                            aria-label="수량 감소"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[12.5px] font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(productId, size, 1)}
                            className="w-7 h-7 inline-flex items-center justify-center text-[#2C2A29] cursor-pointer"
                            aria-label="수량 증가"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-[14px] font-semibold text-[#2C2A29] tabular-nums">
                          {formatKRW(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <Heart className="w-10 h-10 text-[#B5AFA9] mb-3" strokeWidth={1.4} />
              <p className="text-[15px] font-medium text-[#2C2A29] mb-1">
                찜한 상품이 없습니다
              </p>
              <p className="text-[13px] text-[#7A746E]">
                하트 버튼을 눌러 관심 상품을 저장해 두세요.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {wishlistProducts.map((product) => {
                const soldOut = product.status === '품절';
                return (
                  <div
                    key={product.id}
                    className="flex gap-3.5 p-3 rounded-lg bg-white border border-[#2C2A29]/8"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="w-20 h-24 rounded overflow-hidden shrink-0 bg-[#F2ECE4] cursor-pointer"
                    >
                      <GarmentArtwork
                        artConfig={product.artConfig}
                        imageUrl={product.imageUrl}
                        alt={product.name}
                      />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[14px] font-semibold text-[#2C2A29] truncate">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          className="text-[#C97A63] p-0.5 cursor-pointer shrink-0"
                          aria-label={`${product.name} 찜 해제`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#7A746E] mt-0.5">
                        {product.sizeRange} · {product.status}
                      </p>
                      <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-[#2C2A29] tabular-nums">
                          {formatKRW(product.price)}
                        </span>
                        <button
                          type="button"
                          disabled={soldOut}
                          onClick={() => onMoveWishlistToCart(product)}
                          className="h-8 px-3 rounded bg-[#2C2A29] text-[#FAF8F5] text-[12px] font-medium hover:bg-[#C97A63] transition-colors cursor-pointer disabled:bg-[#BDB7B0] disabled:cursor-not-allowed whitespace-nowrap"
                        >
                          {soldOut ? '품절' : '장바구니 담기'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Cart Summary Footer */}
        {activeTab === 'cart' && !orderDone && cartEntries.length > 0 && (
          <div className="px-5 py-4 border-t border-[#2C2A29]/10 bg-white space-y-3">
            <div className="space-y-1.5 text-[13.5px]">
              <div className="flex justify-between text-[#5E5955]">
                <span>상품 금액</span>
                <span className="tabular-nums">{formatKRW(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5E5955]">
                <span>배송비</span>
                <span className="tabular-nums">
                  {shipping === 0 ? '무료' : formatKRW(shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#2C2A29]/10 text-[16px] font-bold text-[#2C2A29]">
                <span>합계 금액</span>
                <span className="tabular-nums">{formatKRW(total)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckoutRequest}
              className="w-full h-12 rounded-md bg-[#C97A63] text-white text-[14.5px] font-semibold hover:bg-[#B36650] transition-colors cursor-pointer"
            >
              주문 상담 접수하기 ({formatKRW(total)})
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
