import React, { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES } from '../constants/initialData';
import { ProductCategory, StoreInfo } from '../types/store';

interface HeaderProps {
  storeInfo: StoreInfo;
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  isAdminLoggedIn: boolean;
  onOpenAdmin: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  storeInfo,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  isAdminLoggedIn,
  onOpenAdmin,
  onGoHome,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const handleCategoryClick = (cat: ProductCategory) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#2C2A29]/12 shadow-[0_4px_20px_rgba(44,42,41,0.06)]'
          : 'bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#2C2A29]/6'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand */}
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-baseline gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97A63] rounded"
            aria-label={`${storeInfo.brandNameKo} 홈으로 이동`}
          >
            <span className="text-[19px] font-bold tracking-tight text-[#2C2A29]">
              {storeInfo.brandNameKo}
            </span>
            <span className="font-editorial text-[19px] font-medium tracking-[0.08em] text-[#6E6A66]">
              {storeInfo.brandNameEn}
            </span>
          </button>

          {/* Desktop Category Nav */}
          <nav
            aria-label="상품 카테고리"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#5A5551]"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#2C2A29] font-semibold' : 'hover:text-[#2C2A29]'
                  }`}
                >
                  {cat}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C97A63]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`w-10 h-10 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                searchOpen || searchQuery
                  ? 'text-[#C97A63] bg-[#C97A63]/10'
                  : 'text-[#2C2A29] hover:bg-[#2C2A29]/6'
              }`}
              aria-label="상품 검색"
            >
              {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-full text-[#2C2A29] hover:bg-[#2C2A29]/6 transition-colors cursor-pointer"
              aria-label={`찜 목록 (${wishlistCount}개)`}
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#7E9181] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-full text-[#2C2A29] hover:bg-[#2C2A29]/6 transition-colors cursor-pointer"
              aria-label={`장바구니 (${cartCount}개)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#C97A63] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <span className="hidden sm:inline-block w-px h-4 bg-[#2C2A29]/15 mx-1" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenAdmin}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isAdminLoggedIn
                  ? 'bg-[#2C2A29] text-[#FAF8F5] hover:bg-[#3F3C3A]'
                  : 'border border-[#2C2A29]/20 text-[#2C2A29] hover:bg-[#2C2A29]/5'
              }`}
            >
              {isAdminLoggedIn && <ShieldCheck className="w-3.5 h-3.5 text-[#C97A63]" />}
              {isAdminLoggedIn ? '관리자 모드' : '관리자 로그인'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full text-[#2C2A29] hover:bg-[#2C2A29]/6 transition-colors cursor-pointer"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-[20px] h-[20px]" /> : <Menu className="w-[20px] h-[20px]" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <div className="relative max-w-xl mx-auto">
              <Search className="w-4 h-4 text-[#6E6A66] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  const el = document.getElementById('catalog');
                  if (el && window.scrollY < 180) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                placeholder="찾으시는 아동복 이름, 소재, 사이즈를 입력해 보세요 (예: 와플, 리넨, 가디건)"
                className="w-full h-11 pl-11 pr-10 rounded-md bg-white border border-[#2C2A29]/15 text-[14px] text-[#2C2A29] placeholder:text-[#8E8984] focus:outline-none focus:border-[#C97A63] focus:ring-2 focus:ring-[#C97A63]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6A66] hover:text-[#2C2A29] p-1 cursor-pointer"
                  aria-label="검색어 지우기"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#2C2A29]/10 bg-[#FAF8F5] animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`h-10 rounded-md text-[13.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#2C2A29] text-[#FAF8F5]'
                        : 'bg-white text-[#2C2A29] border border-[#2C2A29]/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-[#2C2A29]/10 flex items-center justify-between gap-3">
              <a
                href={`tel:${storeInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="text-[13px] text-[#5A5551] hover:text-[#2C2A29] tabular-nums"
              >
                상담 전화 {storeInfo.phone}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[12.5px] font-medium whitespace-nowrap cursor-pointer ${
                  isAdminLoggedIn
                    ? 'bg-[#2C2A29] text-[#FAF8F5]'
                    : 'bg-white border border-[#2C2A29]/20 text-[#2C2A29]'
                }`}
              >
                {isAdminLoggedIn && <ShieldCheck className="w-3.5 h-3.5 text-[#C97A63]" />}
                {isAdminLoggedIn ? '관리자 모드' : '관리자 로그인'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
