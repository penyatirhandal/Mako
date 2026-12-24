import type { Database } from '@/core/database/types';
import type { SecretStore } from '@/core/crypto/secretStore';
import { EncryptionService, PreferencesSecretStore } from '@/core/crypto/secretStore';
import { AuditRepository } from '@/core/repositories/auditRepository';
import { StoreRepository } from '@/core/repositories/storeRepository';
import { ProductRepository } from '@/core/repositories/productRepository';
import { OrderRepository } from '@/core/repositories/orderRepository';
import { OperationalExpenseRepository } from '@/core/repositories/operationalExpenseRepository';
import { RefundRepository } from '@/core/repositories/refundRepository';
import { SettlementRepository } from '@/core/repositories/settlementRepository';
import { ImportRepository } from '@/core/repositories/importRepository';
import { ImportTemplateRepository } from '@/core/repositories/importTemplateRepository';
import { SettingsRepository } from '@/core/repositories/settingsRepository';
import { BackupRepository } from '@/core/repositories/backupRepository';
import { CashRepository } from '@/core/repositories/cashRepository';
import { StoreService } from './storeService';
import { ProductService } from './productService';
import { OrderService } from './orderService';
import { OperationalExpenseService } from './operationalExpenseService';
import { RefundService } from './refundService';
import { SettlementService } from './settlementService';
import { OrderImportService } from './importService';
import { ImportTemplateService } from './importTemplateService';
import { SettlementImportService } from './settlementImportService';
import { BackupService } from './backupService';
import { FinancialService } from './financialService';
import { DashboardService } from './dashboardService';
import { ReportService } from './reportService';
import { ProductProfitService } from './productProfitService';
import { DataHealthService } from './dataHealthService';
import { CashService } from './cashService';

export interface AppServices {
  db: Database;
  encryption: EncryptionService;
  audit: AuditRepository;
  stores: StoreRepository;
  products: ProductRepository;
  orders: OrderRepository;
  expenses: OperationalExpenseRepository;
  refunds: RefundRepository;
  settlements: SettlementRepository;
  imports: ImportRepository;
  importTemplates: ImportTemplateRepository;
  settings: SettingsRepository;
  backupRepo: BackupRepository;
  cash: CashRepository;
  storeService: StoreService;
  productService: ProductService;
  orderService: OrderService;
  expenseService: OperationalExpenseService;
  refundService: RefundService;
  settlementService: SettlementService;
  importService: OrderImportService;
  importTemplateService: ImportTemplateService;
  settlementImportService: SettlementImportService;
  backupService: BackupService;
  financeService: FinancialService;
  dashboardService: DashboardService;
  reportService: ReportService;
  productProfitService: ProductProfitService;
  dataHealthService: DataHealthService;
  cashService: CashService;
}

export function createAppServices(
  db: Database,
  secretStore: SecretStore = new PreferencesSecretStore(),
): AppServices {
  const encryption = new EncryptionService(secretStore);
  const audit = new AuditRepository(db);
  const stores = new StoreRepository(db);
  const products = new ProductRepository(db);
  const orders = new OrderRepository(db);
  const expenses = new OperationalExpenseRepository(db);
  const refunds = new RefundRepository(db);
  const settlements = new SettlementRepository(db);
  const imports = new ImportRepository(db);
  const importTemplates = new ImportTemplateRepository(db);
  const settings = new SettingsRepository(db);
  const backupRepo = new BackupRepository(db);
  const cash = new CashRepository(db);

  const storeService = new StoreService(stores, audit, encryption);
  const productService = new ProductService(db, products, audit);
  const orderService = new OrderService(db, orders, products, stores, audit);
  const cashService = new CashService(db, cash, audit);
  const expenseService = new OperationalExpenseService(db, expenses, stores, audit, cashService);
  const refundService = new RefundService(db, refunds, orders, settlements, audit, cashService);
  const settlementService = new SettlementService(db, settlements, stores, audit, cashService);
  const importService = new OrderImportService(
    db,
    orders,
    products,
    stores,
    refunds,
    imports,
    audit,
  );
  const importTemplateService = new ImportTemplateService(importTemplates, audit);
  const settlementImportService = new SettlementImportService(
    db,
    stores,
    settlements,
    imports,
    cashService,
    audit,
  );
  const backupService = new BackupService(backupRepo, encryption, audit, settings);
  const financeService = new FinancialService(orders, refunds, expenses, settlements);
  const dashboardService = new DashboardService(financeService, stores, orders, cashService);
  const productProfitService = new ProductProfitService(orders, refunds);
  const reportService = new ReportService(financeService, stores, productProfitService);
  const dataHealthService = new DataHealthService(products, settlements, settings);

  return {
    db,
    encryption,
    audit,
    stores,
    products,
    orders,
    expenses,
    refunds,
    settlements,
    imports,
    importTemplates,
    settings,
    backupRepo,
    cash,
    storeService,
    productService,
    orderService,
    expenseService,
    refundService,
    settlementService,
    importService,
    importTemplateService,
    settlementImportService,
    backupService,
    financeService,
    dashboardService,
    reportService,
    productProfitService,
    dataHealthService,
    cashService,
  };
}

let activeServices: AppServices | null = null;

export function setActiveServices(services: AppServices): void {
  activeServices = services;
}

export function getActiveServices(): AppServices {
  if (!activeServices) {
    throw new Error('Aplikasi belum siap. Layanan belum diinisialisasi.');
  }
  return activeServices;
}
