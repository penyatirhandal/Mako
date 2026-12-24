import type {
  ExpenseCategory,
  OrderStatus,
  ProductStatus,
  RefundStatus,
  SettlementStatus,
  StorePlatform,
  StoreStatus,
} from '@/types/entities';
import type {
  CashAccountStatus,
  CashAccountType,
  CashEntrySourceType,
} from '@/types/cash';

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

export const STORE_PLATFORM_LABELS: Record<StorePlatform, string> = {
  shopee: 'Shopee',
  tiktok: 'TikTok Shop',
  other: 'Lainnya',
};

export const STORE_STATUS_LABELS: Record<StoreStatus, string> = {
  active: 'Aktif',
  archived: 'Diarsipkan',
};

export const STORE_STATUS_TONES: Record<StoreStatus, BadgeTone> = {
  active: 'success',
  archived: 'neutral',
};

export const PRODUCT_STATUS_LABELS: Record<ProductStatus, string> = {
  active: 'Aktif',
  inactive: 'Nonaktif',
};

export const PRODUCT_STATUS_TONES: Record<ProductStatus, BadgeTone> = {
  active: 'success',
  inactive: 'neutral',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Menunggu',
  processing: 'Diproses',
  shipped: 'Dikirim',
  delivered: 'Diterima',
  completed: 'Selesai',
  cancelled: 'Batal',
  returned: 'Retur',
  refunded: 'Refund',
};

export const ORDER_STATUS_TONES: Record<OrderStatus, BadgeTone> = {
  pending: 'warning',
  processing: 'info',
  shipped: 'info',
  delivered: 'primary',
  completed: 'success',
  cancelled: 'neutral',
  returned: 'danger',
  refunded: 'danger',
};

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  salary: 'Gaji',
  electricity: 'Listrik',
  internet: 'Internet',
  rent: 'Sewa',
  machine_maintenance: 'Perawatan mesin',
  supplies: 'Bahan pendukung',
  transportation: 'Transportasi',
  other: 'Lainnya',
};

export const REFUND_STATUS_LABELS: Record<RefundStatus, string> = {
  pending: 'Menunggu',
  completed: 'Selesai',
  rejected: 'Ditolak',
};

export const REFUND_STATUS_TONES: Record<RefundStatus, BadgeTone> = {
  pending: 'warning',
  completed: 'success',
  rejected: 'neutral',
};

export const SETTLEMENT_STATUS_LABELS: Record<SettlementStatus, string> = {
  pending: 'Menunggu',
  received: 'Diterima',
};

export const SETTLEMENT_STATUS_TONES: Record<SettlementStatus, BadgeTone> = {
  pending: 'warning',
  received: 'success',
};

export const CASH_ACCOUNT_TYPE_LABELS: Record<CashAccountType, string> = {
  cash: 'Kas tunai',
  bank: 'Bank',
  ewallet: 'E-wallet',
};

export const CASH_ACCOUNT_STATUS_LABELS: Record<CashAccountStatus, string> = {
  active: 'Aktif',
  archived: 'Diarsipkan',
};

export const CASH_ACCOUNT_STATUS_TONES: Record<CashAccountStatus, BadgeTone> = {
  active: 'success',
  archived: 'neutral',
};

export const CASH_SOURCE_TYPE_LABELS: Record<CashEntrySourceType, string> = {
  settlement: 'Settlement',
  operational_expense: 'Biaya operasional',
  advertising_expense: 'Biaya iklan',
  refund: 'Refund',
  transfer: 'Transfer',
  adjustment: 'Penyesuaian',
};

export const CASH_SOURCE_TYPE_TONES: Record<CashEntrySourceType, BadgeTone> = {
  settlement: 'success',
  operational_expense: 'warning',
  advertising_expense: 'warning',
  refund: 'danger',
  transfer: 'info',
  adjustment: 'neutral',
};

export const IMPORT_TYPE_LABELS: Record<string, string> = {
  orders: 'Pesanan',
  order: 'Pesanan',
  settlements: 'Settlement',
  settlement: 'Settlement',
};

export function labelForImportType(value: string): string {
  return IMPORT_TYPE_LABELS[value] ?? value;
}
