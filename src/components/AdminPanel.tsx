import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Database,
  Download,
  ExternalLink,
  KeyRound,
  LogOut,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORIES, ITEM_CATEGORIES, formatDateShort, formatKRW } from '../constants/initialData';
import {
  AdminAuthConfig,
  BackupPayload,
  InquiryRecord,
  Product,
  ProductCategory,
  StoreInfo,
} from '../types/store';
import { ConfirmDialog } from './ConfirmDialog';
import { GarmentArtwork } from './GarmentArtwork';
import { ProductFormModal } from './ProductFormModal';

type AdminTab = 'products' | 'store' | 'account' | 'data';

interface AdminPanelProps {
  products: Product[];
  storeInfo: StoreInfo;
  adminAuth: AdminAuthConfig;
  inquiries: InquiryRecord[];
  onSaveProduct: (product: Product, isNew: boolean) => void;
  onToggleProductStatus: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveStoreInfo: (info: StoreInfo) => void;
  onUpdateAdminAuth: (next: AdminAuthConfig) => void;
  onImportBackup: (payload: BackupPayload) => void;
  onResetSampleData: () => void;
  onClearInquiries: () => void;
  onLogout: () => void;
  onGoToStore: () => void;
  onNotify: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  storeInfo,
  adminAuth,
  inquiries,
  onSaveProduct,
  onToggleProductStatus,
  onDeleteProduct,
  onSaveStoreInfo,
  onUpdateAdminAuth,
  onImportBackup,
  onResetSampleData,
  onClearInquiries,
  onLogout,
  onGoToStore,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<ProductCategory>('전체');
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Store info form state
  const [draftStore, setDraftStore] = useState<StoreInfo>(storeInfo);
  useEffect(() => {
    setDraftStore(storeInfo);
  }, [storeInfo]);

  // Account settings state
  const [draftAdminId, setDraftAdminId] = useState(adminAuth.id);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [accountError, setAccountError] = useState('');
  useEffect(() => {
    setDraftAdminId(adminAuth.id);
  }, [adminAuth.id]);

  const fileImportRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => {
    const total = products.length;
    const onSale = products.filter((p) => p.status === '판매중').length;
    const soldOut = total - onSale;
    const byCategory = ITEM_CATEGORIES.map((cat) => ({
      category: cat,
      count: products.filter((p) => p.category === cat).length,
    }));
    return { total, onSale, soldOut, byCategory };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products
      .filter((p) => {
        if (catFilter !== '전체' && p.category !== catFilter) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.colorway.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [products, search, catFilter]);

  const handleSaveStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftStore.brandNameKo.trim() || !draftStore.phone.trim() || !draftStore.address.trim()) {
      onNotify('업체명, 사업장 주소, 대표 전화번호는 필수 항목입니다.', 'error');
      return;
    }
    onSaveStoreInfo({
      ...draftStore,
      brandNameKo: draftStore.brandNameKo.trim(),
      brandNameEn: draftStore.brandNameEn.trim(),
      address: draftStore.address.trim(),
      phone: draftStore.phone.trim(),
      hours: draftStore.hours.trim(),
      businessNumber: draftStore.businessNumber.trim(),
      notice: draftStore.notice.trim(),
    });
  };

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftAdminId.trim()) {
      setAccountError('관리자 아이디를 입력해 주세요.');
      return;
    }
    if (draftAdminId.trim().length < 4) {
      setAccountError('관리자 아이디는 4자 이상 입력해 주세요.');
      return;
    }
    if (!currentPw) {
      setAccountError('본인 확인을 위해 현재 비밀번호를 입력해 주세요.');
      return;
    }
    if (currentPw !== adminAuth.password) {
      setAccountError('현재 비밀번호가 일치하지 않습니다.');
      return;
    }

    const wantsPasswordChange = newPw.length > 0 || confirmPw.length > 0;
    if (wantsPasswordChange) {
      if (newPw.length < 6) {
        setAccountError('새 비밀번호는 6자 이상으로 설정해 주세요.');
        return;
      }
      if (newPw !== confirmPw) {
        setAccountError('새 비밀번호와 확인 입력이 일치하지 않습니다.');
        return;
      }
    }

    setAccountError('');
    onUpdateAdminAuth({
      id: draftAdminId.trim(),
      password: wantsPasswordChange ? newPw : adminAuth.password,
    });
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
  };

  const handleExportJson = () => {
    const payload: BackupPayload = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      storeInfo,
      products,
      inquiries,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `whimsy-backup-${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify('데이터 백업 JSON 파일을 내려받았습니다.', 'success');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as BackupPayload;
        if (!parsed || !Array.isArray(parsed.products) || parsed.products.length === 0) {
          onNotify('유효한 백업 파일 형식이 아닙니다. (상품 목록 누락)', 'error');
          return;
        }
        onImportBackup(parsed);
      } catch {
        onNotify('JSON 파일을 읽는 중 오류가 발생했습니다.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const tabItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'products', label: '상품 관리', icon: <Package className="w-4 h-4" /> },
    { id: 'store', label: '업체 기본정보', icon: <Building2 className="w-4 h-4" /> },
    { id: 'account', label: '계정 설정', icon: <KeyRound className="w-4 h-4" /> },
    { id: 'data', label: '데이터 · 문의', icon: <Database className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[17px] font-bold tracking-tight text-slate-900 whitespace-nowrap">
              {storeInfo.brandNameKo}
            </span>
            <span className="hidden sm:inline-block w-px h-4 bg-slate-200" aria-hidden="true" />
            <span className="hidden sm:inline-block text-[13px] font-medium text-slate-500 whitespace-nowrap">
              관리자 모드 ({adminAuth.id})
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGoToStore}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-slate-200 bg-white text-[13px] font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              고객 화면 보기
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-slate-900 text-white text-[13px] font-medium hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              로그아웃
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto border-t border-slate-100">
          {tabItems.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 h-11 px-4 text-[13.5px] font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                {tab.label}
                {tab.id === 'data' && inquiries.length > 0 && (
                  <span className="ml-0.5 text-[11px] font-semibold text-[#C97A63] tabular-nums">
                    ({inquiries.length})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: PRODUCTS */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade-in">
            {/* Summary Dashboard Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-[12.5px] font-medium text-slate-500">전체 등록 상품</p>
                <p className="mt-2 text-[28px] font-bold tracking-tight text-slate-900 tabular-nums">
                  {stats.total}
                  <span className="text-[14px] font-medium text-slate-500 ml-1">개</span>
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-[12.5px] font-medium text-slate-500">판매중 상품</p>
                <p className="mt-2 text-[28px] font-bold tracking-tight text-[#4F6853] tabular-nums">
                  {stats.onSale}
                  <span className="text-[14px] font-medium text-slate-500 ml-1">개</span>
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-[12.5px] font-medium text-slate-500">품절 상품</p>
                <p className="mt-2 text-[28px] font-bold tracking-tight text-[#B56550] tabular-nums">
                  {stats.soldOut}
                  <span className="text-[14px] font-medium text-slate-500 ml-1">개</span>
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
                <p className="text-[12.5px] font-medium text-slate-500 mb-2">카테고리별 분포</p>
                <div className="space-y-1.5">
                  {stats.byCategory.map(({ category, count }) => {
                    const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                    return (
                      <div key={category} className="flex items-center gap-2 text-[12px]">
                        <span className="w-12 text-slate-600 shrink-0">{category}</span>
                        <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full bg-slate-700 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-5 text-right text-slate-900 font-semibold tabular-nums">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Product Toolbar & Table */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="상품명, 소재, 색상 검색"
                      className="w-full h-10 pl-9 pr-3 rounded-md border border-slate-300 text-[13.5px] focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <select
                    value={catFilter}
                    onChange={(e) => setCatFilter(e.target.value as ProductCategory)}
                    className="h-10 px-3 rounded-md border border-slate-300 bg-white text-[13.5px] text-slate-800 focus:outline-none focus:border-slate-900"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c === '전체' ? '전체 카테고리' : c}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setFormOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md bg-slate-900 text-white text-[13.5px] font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  신규 상품 등록
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[12px] font-semibold text-slate-600">
                      <th className="py-3 px-4 w-20">사진</th>
                      <th className="py-3 px-4">상품명 / 핵심 정보</th>
                      <th className="py-3 px-4 w-24">카테고리</th>
                      <th className="py-3 px-4 w-28 text-right">판매가</th>
                      <th className="py-3 px-4 w-32 text-center">판매 상태</th>
                      <th className="py-3 px-4 w-44 text-right">관리</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[13.5px]">
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          검색 조건에 맞는 상품이 없습니다.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((product) => {
                        const isOnSale = product.status === '판매중';
                        return (
                          <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3 px-4">
                              <div className="w-12 h-14 rounded overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                                <GarmentArtwork
                                  artConfig={product.artConfig}
                                  imageUrl={product.imageUrl}
                                  alt={product.name}
                                />
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-semibold text-slate-900 leading-[1.35]">
                                {product.name}
                              </p>
                              <p className="text-[12px] text-slate-500 mt-0.5">
                                {product.sizeRange} · {product.colorway}
                                {product.badge ? ` · ${product.badge}` : ''}
                              </p>
                            </td>
                            <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                              {product.category}
                            </td>
                            <td className="py-3 px-4 text-right font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                              {formatKRW(product.price)}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button
                                type="button"
                                onClick={() => onToggleProductStatus(product.id)}
                                className="inline-flex items-center gap-2 cursor-pointer group"
                                aria-label={`${product.name} 상태 전환 (현재 ${product.status})`}
                              >
                                <span
                                  className={`relative w-9 h-5 rounded-full transition-colors ${
                                    isOnSale ? 'bg-[#7E9181]' : 'bg-slate-300'
                                  }`}
                                >
                                  <span
                                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                                      isOnSale ? 'translate-x-4' : 'translate-x-0'
                                    }`}
                                  />
                                </span>
                                <span
                                  className={`text-[12.5px] font-medium whitespace-nowrap ${
                                    isOnSale ? 'text-[#4F6853]' : 'text-slate-500'
                                  }`}
                                >
                                  {product.status}
                                </span>
                              </button>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingProduct(product);
                                    setFormOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1 h-8 px-2.5 rounded border border-slate-300 bg-white text-[12px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  사진/금액 수정
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeletingProduct(product)}
                                  className="inline-flex items-center justify-center w-8 h-8 rounded border border-red-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                                  aria-label={`${product.name} 삭제`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STORE INFO */}
        {activeTab === 'store' && (
          <div className="max-w-2xl bg-white border border-slate-200 rounded-lg p-6 sm:p-8 animate-fade-in">
            <h2 className="text-[19px] font-bold text-slate-900">업체 기본정보 관리</h2>
            <p className="mt-1 text-[13.5px] text-slate-500">
              수정 후 저장하면 고객용 헤더와 푸터에 즉시 반영됩니다.
            </p>

            <form onSubmit={handleSaveStoreSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="si-ko" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    업체명 (한글)
                  </label>
                  <input
                    id="si-ko"
                    type="text"
                    value={draftStore.brandNameKo}
                    onChange={(e) => setDraftStore({ ...draftStore, brandNameKo: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="si-en" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    업체명 (영문)
                  </label>
                  <input
                    id="si-en"
                    type="text"
                    value={draftStore.brandNameEn}
                    onChange={(e) => setDraftStore({ ...draftStore, brandNameEn: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="si-addr" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                  사업장 주소
                </label>
                <input
                  id="si-addr"
                  type="text"
                  value={draftStore.address}
                  onChange={(e) => setDraftStore({ ...draftStore, address: e.target.value })}
                  className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="si-phone" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    대표 전화번호
                  </label>
                  <input
                    id="si-phone"
                    type="text"
                    value={draftStore.phone}
                    onChange={(e) => setDraftStore({ ...draftStore, phone: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] tabular-nums focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="si-hours" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    운영시간
                  </label>
                  <input
                    id="si-hours"
                    type="text"
                    value={draftStore.hours}
                    onChange={(e) => setDraftStore({ ...draftStore, hours: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="si-notice" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                  하단 배송·상담 안내 문구
                </label>
                <input
                  id="si-notice"
                  type="text"
                  value={draftStore.notice}
                  onChange={(e) => setDraftStore({ ...draftStore, notice: e.target.value })}
                  className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                />
              </div>

              {/* Business Registration Number Optional Field + Visibility Toggle */}
              <div className="pt-4 mt-2 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[13.5px] font-semibold text-slate-800">
                      사업자등록번호 화면 표시
                    </p>
                    <p className="text-[12px] text-slate-500 mt-0.5">
                      OFF 상태에서는 고객 화면 푸터에 라벨과 영역이 완전히 숨김 처리됩니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftStore.showBusinessNumber}
                    onClick={() =>
                      setDraftStore({
                        ...draftStore,
                        showBusinessNumber: !draftStore.showBusinessNumber,
                      })
                    }
                    className={`relative w-12 h-6 rounded-full shrink-0 transition-colors cursor-pointer ${
                      draftStore.showBusinessNumber ? 'bg-slate-900' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        draftStore.showBusinessNumber ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <label htmlFor="si-biz" className="block text-[12.5px] font-medium text-slate-600 mb-1">
                    사업자등록번호 (표시 ON 및 번호 입력 시에만 노출)
                  </label>
                  <input
                    id="si-biz"
                    type="text"
                    value={draftStore.businessNumber}
                    onChange={(e) =>
                      setDraftStore({ ...draftStore, businessNumber: e.target.value })
                    }
                    placeholder="예: 123-45-67890"
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] tabular-nums focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="h-10 px-6 rounded-md bg-slate-900 text-white text-[13.5px] font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  업체 정보 저장
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: ACCOUNT SETTINGS */}
        {activeTab === 'account' && (
          <div className="max-w-xl bg-white border border-slate-200 rounded-lg p-6 sm:p-8 animate-fade-in">
            <h2 className="text-[19px] font-bold text-slate-900">관리자 계정 설정</h2>
            <p className="mt-1 text-[13.5px] text-slate-500">
              아이디와 비밀번호 변경 시 브라우저 저장소(localStorage)에 즉시 반영됩니다.
            </p>

            <form onSubmit={handleAccountSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="ac-id" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                  관리자 아이디
                </label>
                <input
                  id="ac-id"
                  type="text"
                  value={draftAdminId}
                  onChange={(e) => {
                    setDraftAdminId(e.target.value);
                    if (accountError) setAccountError('');
                  }}
                  className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label htmlFor="ac-cur" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                  현재 비밀번호 확인 <span className="text-red-500">*</span>
                </label>
                <input
                  id="ac-cur"
                  type="password"
                  value={currentPw}
                  onChange={(e) => {
                    setCurrentPw(e.target.value);
                    if (accountError) setAccountError('');
                  }}
                  placeholder="현재 비밀번호를 입력해 주세요"
                  className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-4">
                <div>
                  <label htmlFor="ac-new" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    새 비밀번호 (변경 시에만 입력, 6자 이상)
                  </label>
                  <input
                    id="ac-new"
                    type="password"
                    value={newPw}
                    onChange={(e) => {
                      setNewPw(e.target.value);
                      if (accountError) setAccountError('');
                    }}
                    placeholder="변경할 비밀번호"
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="ac-confirm" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    새 비밀번호 확인
                  </label>
                  <input
                    id="ac-confirm"
                    type="password"
                    value={confirmPw}
                    onChange={(e) => {
                      setConfirmPw(e.target.value);
                      if (accountError) setAccountError('');
                    }}
                    placeholder="새 비밀번호 다시 입력"
                    className="w-full h-10 px-3.5 rounded-md border border-slate-300 text-[14px] focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              {accountError && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200 text-[13px] font-medium text-red-700">
                  {accountError}
                </div>
              )}

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  className="h-10 px-6 rounded-md bg-slate-900 text-white text-[13.5px] font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  계정 정보 저장
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: DATA MANAGEMENT & INQUIRIES */}
        {activeTab === 'data' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <h2 className="text-[19px] font-bold text-slate-900">데이터 백업 및 복원</h2>
              <p className="mt-1 text-[13.5px] text-slate-500">
                현재 등록된 상품 {products.length}개, 업체 정보, 접수된 문의 내역을 JSON 파일로 백업하거나 복원할 수 있습니다.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-slate-900 text-white text-[13.5px] font-medium hover:bg-slate-800 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  JSON 내보내기 (백업)
                </button>

                <input
                  ref={fileImportRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileImportRef.current?.click()}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-slate-300 bg-white text-slate-800 text-[13.5px] font-medium hover:bg-slate-50 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  JSON 가져오기 (복원)
                </button>

                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(true)}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-red-200 bg-red-50 text-red-700 text-[13.5px] font-medium hover:bg-red-100 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  초기 샘플 20개 데이터로 리셋
                </button>
              </div>
            </div>

            {/* Customer Inquiries Log */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-slate-600" />
                  <h2 className="text-[17px] font-bold text-slate-900">
                    접수된 상품 문의 ({inquiries.length}건)
                  </h2>
                </div>
                {inquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearInquiries}
                    className="text-[12.5px] font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                  >
                    내역 비우기
                  </button>
                )}
              </div>

              {inquiries.length === 0 ? (
                <p className="py-10 text-center text-[13.5px] text-slate-500 bg-slate-50 rounded-md border border-slate-100">
                  아직 접수된 상품 문의가 없습니다.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-md overflow-hidden">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-4 bg-white">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <p className="text-[13.5px] font-semibold text-slate-900">
                          {inq.productName}{' '}
                          <span className="font-normal text-slate-500">({inq.size})</span>
                        </p>
                        <span className="text-[12px] text-slate-400 tabular-nums">
                          {formatDateShort(inq.createdAt)}
                        </span>
                      </div>
                      <p className="text-[13.5px] text-slate-700 leading-[1.6]">{inq.message}</p>
                      <p className="mt-2 text-[12px] text-slate-500 tabular-nums">
                        {inq.customerName} · {inq.customerPhone}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <ProductFormModal
        open={formOpen}
        editingProduct={editingProduct}
        onClose={() => setFormOpen(false)}
        onSave={onSaveProduct}
      />

      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title="상품을 삭제하시겠습니까?"
        description={
          deletingProduct
            ? `‘${deletingProduct.name}’ 상품이 목록과 고객 쇼핑몰에서 즉시 삭제됩니다.`
            : ''
        }
        confirmLabel="삭제하기"
        danger
        onCancel={() => setDeletingProduct(null)}
        onConfirm={() => {
          if (deletingProduct) {
            onDeleteProduct(deletingProduct.id);
            setDeletingProduct(null);
          }
        }}
      />

      <ConfirmDialog
        open={resetConfirmOpen}
        title="초기 샘플 20개 데이터로 리셋하시겠습니까?"
        description="직접 추가하거나 수정한 상품 내역이 초기 20개 아동복 샘플 데이터로 덮어씌워집니다."
        confirmLabel="초기화 실행"
        danger
        onCancel={() => setResetConfirmOpen(false)}
        onConfirm={() => {
          onResetSampleData();
          setResetConfirmOpen(false);
        }}
      />
    </div>
  );
};
