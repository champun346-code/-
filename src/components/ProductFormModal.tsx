import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, RotateCcw, Upload, X } from 'lucide-react';
import { ART_PRESETS, ITEM_CATEGORIES, SIZE_PRESETS, formatKRW } from '../constants/initialData';
import {
  GarmentArtConfig,
  ItemCategory,
  Product,
  ProductBadge,
  ProductStatus,
} from '../types/store';
import { GarmentArtwork } from './GarmentArtwork';

interface ProductFormModalProps {
  open: boolean;
  editingProduct: Product | null;
  onClose: () => void;
  onSave: (product: Product, isNew: boolean) => void;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  open,
  editingProduct,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ItemCategory>('상의');
  const [priceInput, setPriceInput] = useState('32000');
  const [status, setStatus] = useState<ProductStatus>('판매중');
  const [badge, setBadge] = useState<ProductBadge>('신상품');
  const [sizeRange, setSizeRange] = useState('12M~7Y');
  const [colorway, setColorway] = useState('크림 아이보리');
  const [fabric, setFabric] = useState('면 100%');
  const [care, setCare] = useState('찬물 단독 세탁 또는 세탁망 사용');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [artConfig, setArtConfig] = useState<GarmentArtConfig>(ART_PRESETS[2].config);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setPriceInput(String(editingProduct.price));
      setStatus(editingProduct.status);
      setBadge(editingProduct.badge);
      setSizeRange(editingProduct.sizeRange);
      setColorway(editingProduct.colorway);
      setFabric(editingProduct.fabric);
      setCare(editingProduct.care);
      setSummary(editingProduct.summary);
      setDescription(editingProduct.description);
      setImageUrl(editingProduct.imageUrl || '');
      setArtConfig(editingProduct.artConfig);
    } else {
      setName('');
      setCategory('상의');
      setPriceInput('32000');
      setStatus('판매중');
      setBadge('신상품');
      setSizeRange('12M~7Y');
      setColorway('내추럴 아이보리');
      setFabric('면 100%');
      setCare('찬물 단독 세탁 또는 세탁망 사용');
      setSummary('');
      setDescription('');
      setImageUrl('');
      setArtConfig(ART_PRESETS[2].config);
    }
    setError('');
  }, [open, editingProduct]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const parsedPrice = Number(priceInput.replace(/[^0-9]/g, ''));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일(JPG, PNG, WEBP 등)만 업로드할 수 있습니다.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError('이미지 용량은 3MB 이하로 업로드해 주세요. (브라우저 저장 공간 보호)');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setError('');
      }
    };
    reader.onerror = () => {
      setError('이미지 파일을 읽는 중 오류가 발생했습니다.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('상품명을 입력해 주세요.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setError('올바른 판매 금액을 입력해 주세요.');
      return;
    }
    if (!summary.trim()) {
      setError('한 줄 요약을 입력해 주세요.');
      return;
    }

    const now = new Date().toISOString();
    const productData: Product = {
      id: editingProduct ? editingProduct.id : `whimsy-${Date.now().toString(36)}`,
      name: name.trim(),
      category,
      price: Math.round(parsedPrice),
      status,
      badge,
      sizeRange: sizeRange.trim() || '12M~7Y',
      sizes:
        editingProduct && editingProduct.category === category
          ? editingProduct.sizes
          : SIZE_PRESETS[category],
      colorway: colorway.trim() || '내추럴 아이보리',
      fabric: fabric.trim() || '면 100%',
      care: care.trim() || '찬물 단독 세탁 권장',
      summary: summary.trim(),
      description: description.trim() || summary.trim(),
      imageUrl: imageUrl.trim(),
      artConfig,
      createdAt: editingProduct ? editingProduct.createdAt : now,
    };

    onSave(productData, !editingProduct);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-900/55 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-title"
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 id="product-form-title" className="text-[18px] font-bold text-slate-900">
              {editingProduct ? '상품 정보 · 사진 · 금액 수정' : '신규 상품 등록'}
            </h2>
            <p className="text-[12.5px] text-slate-500 mt-0.5">
              저장 즉시 고객용 쇼핑몰에 반영됩니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="폼 닫기"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Image & Live Preview Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="md:col-span-4">
              <div className="aspect-[5/6] rounded-md overflow-hidden border border-slate-200 bg-white">
                <GarmentArtwork
                  artConfig={artConfig}
                  imageUrl={imageUrl}
                  alt={name || '상품 미리보기'}
                />
              </div>
              <p className="text-[11.5px] text-slate-500 text-center mt-2">
                {imageUrl ? '사용자 사진 적용 중' : '기본 SVG 일러스트 적용 중'}
              </p>
            </div>

            <div className="md:col-span-8 flex flex-col gap-3.5 justify-center">
              <div>
                <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                  상품 사진 변경 (파일 업로드 또는 URL 입력)
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-slate-900 text-white text-[13px] font-medium hover:bg-slate-800 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    내 PC 사진 업로드
                  </button>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => setImageUrl('')}
                      className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-md border border-slate-300 bg-white text-slate-700 text-[13px] font-medium hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      기본 일러스트로 초기화
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="product-image-url"
                  className="block text-[12px] font-medium text-slate-600 mb-1"
                >
                  이미지 URL 직접 입력
                </label>
                <div className="relative">
                  <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="product-image-url"
                    type="text"
                    value={imageUrl.startsWith('data:') ? '' : imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder={
                      imageUrl.startsWith('data:')
                        ? '업로드된 사진이 적용되었습니다 (새 URL 입력 시 교체)'
                        : 'https://example.com/product.jpg'
                    }
                    className="w-full h-10 pl-9 pr-3 rounded-md border border-slate-300 bg-white text-[13px] text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[12px] font-medium text-slate-600 mb-1.5">
                  기본 일러스트 스타일 선택
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ART_PRESETS.map((preset) => {
                    const selected =
                      !imageUrl &&
                      artConfig.type === preset.config.type &&
                      artConfig.primaryColor === preset.config.primaryColor;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setArtConfig(preset.config);
                          setImageUrl('');
                        }}
                        className={`h-8 px-2.5 rounded text-[11.5px] font-medium border cursor-pointer transition-colors ${
                          selected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Core Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="pf-name" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                상품명 <span className="text-red-500">*</span>
              </label>
              <input
                id="pf-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="예: 오가닉 코튼 와플 실내복 세트"
                className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label htmlFor="pf-price" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                판매 금액 (원) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="pf-price"
                  type="text"
                  inputMode="numeric"
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="32000"
                  className="w-full h-10 pl-3.5 pr-24 rounded-md border border-slate-300 text-[14px] font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-slate-900"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-slate-500 tabular-nums pointer-events-none">
                  {Number.isFinite(parsedPrice) ? formatKRW(parsedPrice) : '0원'}
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="pf-category" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                카테고리
              </label>
              <select
                id="pf-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 text-[14px] text-slate-900 bg-white focus:outline-none focus:border-slate-900"
              >
                {ITEM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="pf-status" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                판매 상태
              </label>
              <select
                id="pf-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProductStatus)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 text-[14px] text-slate-900 bg-white focus:outline-none focus:border-slate-900"
              >
                <option value="판매중">판매중</option>
                <option value="품절">품절</option>
              </select>
            </div>

            <div>
              <label htmlFor="pf-badge" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                강조 배지
              </label>
              <select
                id="pf-badge"
                value={badge}
                onChange={(e) => setBadge(e.target.value as ProductBadge)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 text-[14px] text-slate-900 bg-white focus:outline-none focus:border-slate-900"
              >
                <option value="">없음</option>
                <option value="신상품">신상품</option>
                <option value="베스트">베스트</option>
                <option value="시즌 한정">시즌 한정</option>
              </select>
            </div>

            <div>
              <label htmlFor="pf-size" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                사이즈 범위
              </label>
              <input
                id="pf-size"
                type="text"
                value={sizeRange}
                onChange={(e) => setSizeRange(e.target.value)}
                placeholder="예: 12M~7Y"
                className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label htmlFor="pf-color" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                대표 색상
              </label>
              <input
                id="pf-color"
                type="text"
                value={colorway}
                onChange={(e) => setColorway(e.target.value)}
                placeholder="예: 크림 아이보리"
                className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="pf-fabric" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                소재 / 혼용률
              </label>
              <input
                id="pf-fabric"
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                placeholder="예: 오가닉 면 100%"
                className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="pf-care" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                세탁 및 관리 안내
              </label>
              <input
                id="pf-care"
                type="text"
                value={care}
                onChange={(e) => setCare(e.target.value)}
                placeholder="예: 찬물 단독 세탁 또는 세탁망 사용"
                className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="pf-summary" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                한 줄 요약 <span className="text-red-500">*</span>
              </label>
              <input
                id="pf-summary"
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="예: 사계절 쾌적하게 입는 무형광 순면 와플 상하의 세트"
                className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="pf-desc" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                상세 설명
              </label>
              <textarea
                id="pf-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="원단의 촉감, 핏, 코디 제안 등 학부모 고객에게 도움이 되는 설명을 입력해 주세요."
                className="w-full p-3.5 rounded-md border border-slate-300 text-[14px] text-slate-900 focus:outline-none focus:border-slate-900 resize-y"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-md bg-red-50 border border-red-200 text-[13px] font-medium text-red-700">
              {error}
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-5 rounded-md border border-slate-300 bg-white text-[13.5px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="h-10 px-6 rounded-md bg-slate-900 text-white text-[13.5px] font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {editingProduct ? '수정 내용 저장' : '상품 등록'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
