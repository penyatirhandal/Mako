export const STORE_PLATFORMS = ['shopee', 'tiktok', 'other'] as const;
export type StorePlatform = (typeof STORE_PLATFORMS)[number];

export const STORE_STATUSES = ['active', 'archived'] as const;
export type StoreStatus = (typeof STORE_STATUSES)[number];

export const PRODUCT_STATUSES = ['active', 'inactive'] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export const ORDER_STATUSES = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'completed',
  'cancelled',
  'returned',
  'refunded',
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const EXPENSE_CATEGORIES = [
  'salary',
  'electricity',
  'internet',
  'rent',
  'machine_maintenance',
  'supplies',
  'transportation',
  'other',
] as const;
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export const REFUND_STATUSES = ['pending', 'completed', 'rejected'] as const;
export type RefundStatus = (typeof REFUND_STATUSES)[number];

export const SETTLEMENT_STATUSES = ['pending', 'received'] as const;
export type SettlementStatus = (typeof SETTLEMENT_STATUSES)[number];

/** Nilai uang selalu integer Rupiah. */
export type Money = number;
/** Tanggal bisnis: YYYY-MM-DD (Asia/Jakarta). */
export type BusinessDate = string;
/** Waktu ISO 8601 untuk metadata. */
export type IsoDateTime = string;

export interface Store {
  id: string;
  name: string;
  platform: StorePlatform;
  email: string | null;
  phone: string | null;
  ktpName: string | null;
  status: StoreStatus;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

/** Hanya diminta setelah pengguna memberikan tindakan eksplisit. */
export interface StoreSensitiveData {
  password: string | null;
  bankAccount: string | null;
}

export interface StoreRecord extends Store {
  passwordEnc: string | null;
  bankAccountEnc: string | null;
}

export interface StoreInput {
  name: string;
  platform: StorePlatform;
  email?: string | null;
  phone?: string | null;
  ktpName?: string | null;
  password?: string | null;
  bankAccount?: string | null;
  status?: StoreStatus;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string | null;
  variant: string | null;
  price: Money;
  currentCost: Money;
  status: ProductStatus;
  notes: string | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface ProductCostEntry {
  id: string;
  productId: string;
  cost: Money;
  effectiveAt: BusinessDate;
  note: string | null;
  createdAt: IsoDateTime;
}

export interface ProductPriceEntry {
  id: string;
  productId: string;
  price: Money;
  effectiveAt: BusinessDate;
  createdAt: IsoDateTime;
}

export interface ProductInput {
  name: string;
  sku: string;
  category?: string | null;
  variant?: string | null;
  price: Money;
  cost?: Money | null;
  status: ProductStatus;
  notes?: string | null;
}

export interface Order {
  id: string;
  storeId: string;
  marketplaceOrderId: string;
  orderDate: BusinessDate;
  status: OrderStatus;
  sellerDiscount: Money;
  marketplaceDiscount: Money;
  shippingPaid: Money;
  settlementValue: Money | null;
  notes: string | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string | null;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: Money;
  hppSnapshot: Money;
  createdAt: IsoDateTime;
}

export interface OrderItemInput {
  id?: string;
  productId: string | null;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: Money;
  hppSnapshot?: Money;
}

export interface OrderInput {
  storeId: string;
  marketplaceOrderId: string;
  orderDate: BusinessDate;
  status: OrderStatus;
  sellerDiscount: Money;
  marketplaceDiscount: Money;
  shippingPaid: Money;
  settlementValue?: Money | null;
  notes?: string | null;
  items: OrderItemInput[];
}

export interface OrderListItem extends Order {
  storeName: string;
  grossSales: Money;
  itemCount: number;
  unitCount: number;
  refundTotal: Money;
  netSales: Money;
}

export interface OrderDetail extends Order {
  storeName: string;
  items: OrderItem[];
  refunds: Refund[];
  grossSales: Money;
  cogs: Money;
  refundTotal: Money;
  netSales: Money;
  estimatedProfit: Money;
}

export interface OperationalExpense {
  id: string;
  storeId: string | null;
  expenseDate: BusinessDate;
  category: ExpenseCategory;
  amount: Money;
  description: string;
  receiptNote: string | null;
  /** Rekening kas sumber dana. Wajib jika biaya sudah dibayar. */
  accountId: string | null;
  isPaid: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface OperationalExpenseListItem extends OperationalExpense {
  storeName: string | null;
  accountName: string | null;
}

export interface OperationalExpenseInput {
  storeId?: string | null;
  expenseDate: BusinessDate;
  category: ExpenseCategory;
  amount: Money;
  description: string;
  receiptNote?: string | null;
  accountId?: string | null;
  isPaid?: boolean;
}

export interface Refund {
  id: string;
  storeId: string;
  orderId: string;
  settlementId: string | null;
  refundDate: BusinessDate;
  amount: Money;
  quantity: number;
  reason: string;
  status: RefundStatus;
  notes: string | null;
  /** Rekening kas untuk refund yang tidak termasuk pencairan settlement. */
  accountId: string | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface RefundListItem extends Refund {
  storeName: string;
  marketplaceOrderId: string;
  orderStatus: OrderStatus;
  accountName: string | null;
}

export interface RefundInput {
  orderId: string;
  settlementId?: string | null;
  refundDate: BusinessDate;
  amount: Money;
  quantity: number;
  reason: string;
  status: RefundStatus;
  notes?: string | null;
  accountId?: string | null;
}

export interface Settlement {
  id: string;
  storeId: string;
  settlementNo: string;
  settlementDate: BusinessDate;
  grossSales: Money;
  totalDeductions: Money;
  totalPayout: Money;
  status: SettlementStatus;
  notes: string | null;
  /** Rekening tujuan pencairan. Wajib saat status diterima. */
  accountId: string | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface SettlementListItem extends Settlement {
  storeName: string;
  accountName: string | null;
}

export interface SettlementInput {
  storeId: string;
  settlementNo: string;
  settlementDate: BusinessDate;
  grossSales: Money;
  totalDeductions: Money;
  totalPayout: Money;
  status: SettlementStatus;
  notes?: string | null;
  accountId?: string | null;
}

export const IMPORT_TYPES = ['orders', 'settlements'] as const;
export type ImportType = (typeof IMPORT_TYPES)[number];

/** Pemetaan kolom file ke field import. Null berarti kolom tidak dipakai. */
export type ImportMappingValues = Record<string, string | null>;

export interface ImportTemplate {
  id: string;
  name: string;
  marketplace: StorePlatform;
  importType: ImportType;
  mapping: ImportMappingValues;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface ImportBatch {
  id: string;
  importType: string;
  fileName: string;
  totalRows: number;
  successRows: number;
  failedRows: number;
  skippedRows: number;
  notes: string | null;
  createdAt: IsoDateTime;
}

export interface ImportError {
  id: string;
  batchId: string;
  rowNumber: number;
  message: string;
  rawData: string | null;
  createdAt: IsoDateTime;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  details: string | null;
  createdAt: IsoDateTime;
}

export interface DateRange {
  from: BusinessDate;
  to: BusinessDate;
}

export interface StoreFilters {
  includeArchived?: boolean;
  search?: string;
  platform?: StorePlatform | null;
}

export interface ProductFilters {
  search?: string;
  status?: ProductStatus | 'all';
  category?: string | null;
}

export interface OrderFilters {
  search?: string;
  storeId?: string | null;
  status?: OrderStatus | 'all';
  from?: BusinessDate | null;
  to?: BusinessDate | null;
  page?: number;
  pageSize?: number;
}

export interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface DataCounts {
  stores: number;
  products: number;
  orders: number;
  refunds: number;
  settlements: number;
  operationalExpenses: number;
}
