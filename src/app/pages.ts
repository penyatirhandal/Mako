import type { RouteDefinition } from './router';
import { dashboardPage } from '@/modules/dashboard/dashboardPage';
import { storeListPage } from '@/modules/stores/storeListPage';
import { storeDetailPage } from '@/modules/stores/storeDetailPage';
import { storeFormPage } from '@/modules/stores/storeFormPage';
import { productListPage } from '@/modules/products/productListPage';
import { productDetailPage } from '@/modules/products/productDetailPage';
import { productFormPage } from '@/modules/products/productFormPage';
import { orderListPage } from '@/modules/orders/orderListPage';
import { orderDetailPage } from '@/modules/orders/orderDetailPage';
import { orderFormPage } from '@/modules/orders/orderFormPage';
import { orderImportPage } from '@/modules/orders/orderImportPage';
import { settlementImportPage } from '@/modules/imports/settlementImportPage';
import {
  importTemplateFormPage,
  importTemplateListPage,
} from '@/modules/imports/importTemplatePages';
import { financeOverviewPage } from '@/modules/finance/financeOverviewPage';
import { expenseListPage, expenseFormPage } from '@/modules/finance/expensePages';
import { refundListPage, refundFormPage } from '@/modules/finance/refundPages';
import { settlementListPage, settlementFormPage } from '@/modules/finance/settlementPages';
import {
  cashAccountFormPage,
  cashAdjustmentFormPage,
  cashLedgerPage,
  cashOverviewPage,
  cashReconciliationFormPage,
  cashTransferFormPage,
} from '@/modules/finance/cashPages';
import { reportsPage } from '@/modules/reports/reportsPage';
import { healthPage } from '@/modules/health/healthPage';
import { settingsPage } from '@/modules/settings/settingsPage';
import { morePage } from '@/modules/more/morePage';

export const APP_ROUTES: RouteDefinition[] = [
  { path: '/dashboard', title: 'Dashboard', render: dashboardPage },

  { path: '/stores', title: 'Toko', render: storeListPage },
  { path: '/stores/new', title: 'Toko baru', render: storeFormPage },
  { path: '/stores/:id', title: 'Detail toko', render: storeDetailPage },
  { path: '/stores/:id/edit', title: 'Ubah toko', render: storeFormPage },

  { path: '/products', title: 'Produk', render: productListPage },
  { path: '/products/new', title: 'Produk baru', render: productFormPage },
  { path: '/products/:id', title: 'Detail produk', render: productDetailPage },
  { path: '/products/:id/edit', title: 'Ubah produk', render: productFormPage },

  { path: '/orders', title: 'Pesanan', render: orderListPage },
  { path: '/orders/new', title: 'Pesanan baru', render: orderFormPage },
  { path: '/orders/import', title: 'Import pesanan', render: orderImportPage },
  { path: '/orders/:id', title: 'Detail pesanan', render: orderDetailPage },
  { path: '/orders/:id/edit', title: 'Ubah pesanan', render: orderFormPage },

  { path: '/imports/templates', title: 'Template import', render: importTemplateListPage },
  { path: '/imports/templates/new', title: 'Template import baru', render: importTemplateFormPage },
  {
    path: '/imports/templates/:id/edit',
    title: 'Ubah template import',
    render: importTemplateFormPage,
  },

  { path: '/finance', title: 'Keuangan', render: financeOverviewPage },

  { path: '/finance/cash', title: 'Kas & rekening', render: cashOverviewPage },
  { path: '/finance/cash/new', title: 'Rekening kas baru', render: cashAccountFormPage },
  { path: '/finance/cash/ledger', title: 'Buku besar kas', render: cashLedgerPage },
  { path: '/finance/cash/transfers/new', title: 'Transfer kas', render: cashTransferFormPage },
  {
    path: '/finance/cash/reconciliations/new',
    title: 'Rekonsiliasi kas',
    render: cashReconciliationFormPage,
  },
  {
    path: '/finance/cash/adjustments/new',
    title: 'Penyesuaian kas',
    render: cashAdjustmentFormPage,
  },
  { path: '/finance/cash/:id/edit', title: 'Ubah rekening kas', render: cashAccountFormPage },

  { path: '/finance/expenses', title: 'Biaya operasional', render: expenseListPage },
  { path: '/finance/expenses/new', title: 'Biaya operasional baru', render: expenseFormPage },
  {
    path: '/finance/expenses/:id/edit',
    title: 'Ubah biaya operasional',
    render: expenseFormPage,
  },

  { path: '/finance/refunds', title: 'Refund', render: refundListPage },
  { path: '/finance/refunds/new', title: 'Refund baru', render: refundFormPage },
  { path: '/finance/refunds/:id/edit', title: 'Ubah refund', render: refundFormPage },

  { path: '/finance/settlements', title: 'Settlement', render: settlementListPage },
  { path: '/finance/settlements/import', title: 'Import settlement', render: settlementImportPage },
  { path: '/finance/settlements/new', title: 'Settlement baru', render: settlementFormPage },
  {
    path: '/finance/settlements/:id/edit',
    title: 'Ubah settlement',
    render: settlementFormPage,
  },

  { path: '/reports', title: 'Laporan', render: reportsPage },
  { path: '/health', title: 'Kesehatan data', render: healthPage },
  { path: '/settings', title: 'Pengaturan', render: settingsPage },
  { path: '/more', title: 'Lainnya', render: morePage },
];
