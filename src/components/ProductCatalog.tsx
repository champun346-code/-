import React from 'react';
import { Heart, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, formatKRW } from '../constants/initialData';
import { Product, ProductCategory, SortOption } from '../types/store';
import { GarmentArtwork } from './GarmentArtwork';

interface ProductCatalogProps {
  products: Product[];
  allCount: number;
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  allCount,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
}) => {
  const hasActiveFilter = selectedCategory !== '전체' || searchQuery.trim().length > 0;

  return (
    <section
      id="catalog"
      className="scroll-mt-20 border-t border-[#2C2A29]/8 bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[12.5px] font-medium text-[#7E9181] tracking-[0.04em] mb-2">
              컬렉션
            </p>
            <h2 className="text-[24px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#2C2A29]">
              이번 시즌 추천 아이템
            </h2>
          </div>
          <p className="text-[13.5px] text-[#6E6A66] tabular-nums">
            전체 {allCount}개 중 <strong className="font-semibold text-[#2C2A29]">{products.length}개</strong> 상품
          </p>
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 mb-8 border-b border-[#2C2A29]/10">
          {/* Interactive Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`px-4 h-10 rounded-md text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2C2A29] text-[#FAF8F5]'
                      : 'bg-white text-[#5A5551] border border-[#2C2A29]/12 hover:border-[#2C2A29]/30 hover:text-[#2C2A29]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="inline-flex items-center gap-1.5 h-10 px-3 rounded-md bg-[#C97A63]/10 text-[#9A4E39] text-[13px] font-medium whitespace-nowrap cursor-pointer hover:bg-[#C97A63]/18"
              >
                “{searchQuery.trim()}”
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <label className="relative inline-flex items-center shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#6E6A66] absolute left-3 pointer-events-none" />
              <span className="sr-only">상품 정렬 기준</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-10 pl-8 pr-8 rounded-md bg-white border border-[#2C2A29]/14 text-[13.5px] font-medium text-[#2C2A29] focus:outline-none focus:border-[#C97A63] cursor-pointer"
              >
                <option value="latest">최신순</option>
                <option value="price_asc">낮은가격순</option>
                <option value="price_desc">높은가격순</option>
              </select>
            </label>
          </div>
        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="py-20 px-6 text-center bg-white border border-[#2C2A29]/8 rounded-lg">
            <SearchX className="w-10 h-10 text-[#A6A09A] mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="text-[18px] font-semibold text-[#2C2A29] mb-2">
              조건에 맞는 상품이 없습니다
            </h3>
            <p className="text-[14px] text-[#6E6A66] mb-6 max-w-sm mx-auto leading-[1.6]">
              검색어를 다르게 입력하시거나 카테고리 필터를 초기화해 전체 컬렉션을 살펴보세요.
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('전체');
                  onSearchChange('');
                }}
                className="h-10 px-5 rounded-md bg-[#2C2A29] text-[#FAF8F5] text-[13.5px] font-medium hover:bg-[#C97A63] transition-colors cursor-pointer"
              >
                전체 상품 보기
              </button>
            )}
          </div>
        ) : (
          /* Product Grid */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-11">
            {products.map((product) => {
              const wished = wishlistIds.includes(product.id);
              const soldOut = product.status === '품절';
              const shortFabric = product.fabric.split('/')[0].trim();

              return (
                <article
                  key={product.id}
                  className="group flex flex-col"
                >
                  {/* Visual Frame */}
                  <div className="relative aspect-[5/6] w-full overflow-hidden rounded-md bg-[#F2ECE4] mb-3.5 transition-shadow duration-300 group-hover:shadow-[0_14px_30px_rgba(44,42,41,0.09)]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C97A63]"
                      aria-label={`${product.name} 상세 보기`}
                    >
                      <GarmentArtwork
                        artConfig={product.artConfig}
                        imageUrl={product.imageUrl}
                        alt={`${product.name} (${product.colorway})`}
                        className={soldOut ? 'opacity-65 grayscale-[20%]' : ''}
                      />
                    </button>

                    {/* Subtle Corner Status Label (single concise tag) */}
                    {soldOut ? (
                      <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded bg-[#2C2A29]/88 text-[#FAF8F5] text-[11px] font-medium">
                        품절
                      </span>
                    ) : product.badge ? (
                      <span
                        className={`pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-medium ${
                          product.badge === '신상품'
                            ? 'bg-[#7E9181] text-white'
                            : product.badge === '베스트'
                              ? 'bg-[#C97A63] text-white'
                              : 'bg-white/92 text-[#2C2A29]'
                        }`}
                      >
                        {product.badge}
                      </span>
                    ) : null}

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                        wished
                          ? 'bg-white text-[#C97A63] shadow-sm'
                          : 'bg-white/80 text-[#5A5551] hover:bg-white hover:text-[#C97A63]'
                      }`}
                      aria-label={wished ? `${product.name} 찜 해제` : `${product.name} 찜하기`}
                    >
                      <Heart
                        className="w-[16px] h-[16px]"
                        fill={wished ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Clean Unboxed Card Metadata */}
                  <div className="flex flex-col flex-1">
                    <div className="flex items-center gap-1.5 text-[11.5px] text-[#7A746E] mb-1 truncate">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className={soldOut ? 'text-[#8E8984]' : 'text-[#5F7362]'}>
                        {product.status}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] text-[#2C2A29] group-hover:text-[#C97A63] transition-colors leading-[1.4] mb-1 cursor-pointer line-clamp-2"
                    >
                      {product.name}
                    </button>

                    <p className="text-[12px] text-[#7A746E] truncate mb-2">
                      {product.sizeRange} · {shortFabric}
                    </p>

                    <div className="mt-auto pt-1 flex items-center justify-between gap-2">
                      <span
                        className={`text-[15px] font-semibold tabular-nums ${
                          soldOut ? 'text-[#9A948E] line-through' : 'text-[#2C2A29]'
                        }`}
                      >
                        {formatKRW(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-[12px] font-medium text-[#6E6A66] hover:text-[#2C2A29] underline underline-offset-4 decoration-[#2C2A29]/20 hover:decoration-[#2C2A29] cursor-pointer whitespace-nowrap"
                      >
                        상세보기
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
