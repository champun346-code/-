export type ProductCategory = '전체' | '아우터' | '상의' | '하의' | '원피스' | '액세서리';

export type ItemCategory = Exclude<ProductCategory, '전체'>;

export type ProductStatus = '판매중' | '품절';

export type ProductBadge = '신상품' | '베스트' | '시즌 한정' | '';

export type SortOption = 'latest' | 'price_asc' | 'price_desc';

export type GarmentArtType =
  | 'quilted_vest'
  | 'knit_cardigan'
  | 'trench_coat'
  | 'fleece_jacket'
  | 'waffle_set'
  | 'stripe_tee'
  | 'sailor_blouse'
  | 'sweatshirt'
  | 'linen_shirt'
  | 'rib_turtleneck'
  | 'corduroy_jogger'
  | 'linen_romper'
  | 'denim_overall'
  | 'bloomer_pants'
  | 'gingham_dress'
  | 'knit_pinafore'
  | 'tiered_dress'
  | 'cotton_bonnet'
  | 'knit_beanie'
  | 'knee_socks';

export interface GarmentArtConfig {
  type: GarmentArtType;
  bgColor: string;
  bgAccent: string;
  primaryColor: string;
  secondaryColor: string;
  detailColor: string;
  pattern?: 'none' | 'waffle' | 'stripe' | 'gingham' | 'quilt' | 'rib' | 'corduroy' | 'floral';
}

export interface Product {
  id: string;
  name: string;
  category: ItemCategory;
  price: number;
  status: ProductStatus;
  badge: ProductBadge;
  summary: string;
  description: string;
  sizeRange: string;
  sizes: string[];
  fabric: string;
  care: string;
  colorway: string;
  imageUrl: string;
  artConfig: GarmentArtConfig;
  createdAt: string;
}

export interface StoreInfo {
  brandNameKo: string;
  brandNameEn: string;
  address: string;
  phone: string;
  hours: string;
  businessNumber: string;
  showBusinessNumber: boolean;
  notice: string;
}

export interface AdminAuthConfig {
  id: string;
  password: string;
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface InquiryRecord {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  customerPhone: string;
  size: string;
  message: string;
  createdAt: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface BackupPayload {
  version: string;
  exportedAt: string;
  storeInfo: StoreInfo;
  products: Product[];
  inquiries?: InquiryRecord[];
}
