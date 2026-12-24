import { describe, expect, it } from 'vitest';
import { createTestContext } from './helpers/testContext';
import type { TabularData } from '@/core/import-export/spreadsheet';
import {
  autoDetectMappingFor,
  validateMappingFor,
} from '@/core/import-export/importFields';

const SETTLEMENT_HEADERS = [
  'No Settlement',
  'Tanggal Pencairan',
  'Total Penjualan',
  'Total Potongan',
  'Total Pencairan',
  'Status',
  'Catatan',
];

function tabular(fileName: string, headers: string[], rows: string[][]): TabularData {
  return {
    fileName,
    headers,
    rows: rows.map((values, index) => ({ rowNumber: index + 2, values })),
  };
}

async function seed() {
  const context = await createTestContext();
  const store = await context.services.storeService.create({ name: 'Toko Uji', platform: 'shopee' });
  const product = await context.services.productService.create({
    name: 'Kaos',
    sku: 'KAOS-01',
    price: 100_000,
    cost: 60_000,
    status: 'active',
  });
  const order = await context.services.orderService.create({
    storeId: store.id,
    marketplaceOrderId: 'MP-1001',
    orderDate: '2026-02-01',
    status: 'completed',
    sellerDiscount: 0,
    marketplaceDiscount: 0,
    shippingPaid: 0,
    items: [
      {
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        quantity: 2,
        unitPrice: 100_000,
      },
    ],
  });
  const account = await context.services.cashService.createAccount({
    name: 'Bank marketplace',
    type: 'bank',
    openingBalance: 0,
    status: 'active',
  });
  return { ...context, store, product, order, account };
}

describe('import settlement marketplace', () => {
  it('mewajibkan rekening tujuan untuk settlement diterima', async () => {
    const { services, store } = await seed();
    const mapping = autoDetectMappingFor(SETTLEMENT_HEADERS, 'settlements');
    expect(validateMappingFor(mapping, SETTLEMENT_HEADERS, 'settlements')).toEqual([]);
    const data = tabular('pencairan.csv', SETTLEMENT_HEADERS, [
      ['ST-1', '2026-02-03', '200000', '20000', '180000', 'diterima', 'Pencairan Feng Shui'],
    ]);

    const withoutAccount = await services.settlementImportService.previewSettlements(
      data,
      mapping,
      store.id,
      null,
    );
    expect(withoutAccount.accountError).toMatch(/rekening tujuan/);
    await expect(
      services.settlementImportService.executeSettlements(withoutAccount),
    ).rejects.toThrow(/rekening tujuan/);
  });

  it('membuat settlement, memposting kas hanya untuk yang diterima, dan melewati duplikat', async () => {
    const { services, store, account } = await seed();
    const mapping = autoDetectMappingFor(SETTLEMENT_HEADERS, 'settlements');
    const data = tabular('pencairan.csv', SETTLEMENT_HEADERS, [
      ['ST-1', '2026-02-03', '200000', '20000', '180000', 'diterima', 'Pencairan I'],
      ['ST-2', '04/02/2026', '100000', '10000', '90000', 'pending', 'Pencairan II'],
      ['ST-3', '2026-02-05', '120000', '20000', '90000', 'diterima', 'Selisih'],
      ['ST-1', '2026-02-03', '200000', '20000', '180000', 'diterima', 'Duplikat'],
    ]);

    const preview = await services.settlementImportService.previewSettlements(
      data,
      mapping,
      store.id,
      account.id,
    );
    expect(preview.mappingErrors).toEqual([]);
    expect(preview.accountError).toBeNull();
    expect(preview.validCount).toBe(3);
    expect(preview.duplicateCount).toBe(1);
    expect(preview.invalidCount).toBe(0);
    expect(preview.warnings.join(' ')).toMatch(/tidak sama/);

    const result = await services.settlementImportService.executeSettlements(preview);
    expect(result.settlementCount).toBe(3);
    expect(result.skippedRows).toBe(1);

    const settlements = await services.settlements.list({ storeId: store.id, pageSize: 50 });
    expect(settlements.items.map((item) => item.settlementNo).sort()).toEqual([
      'ST-1',
      'ST-2',
      'ST-3',
    ]);
    const received = settlements.items.find((item) => item.settlementNo === 'ST-1');
    expect(received).toMatchObject({ status: 'received', totalPayout: 180_000 });
    expect(received?.accountId).toBe(account.id);
    const pending = settlements.items.find((item) => item.settlementNo === 'ST-2');
    expect(pending).toMatchObject({ status: 'pending', settlementDate: '2026-02-04' });
    expect(pending?.accountId).toBeNull();

    const entries = await services.cashService.listEntries({ sourceType: 'settlement' });
    expect(entries.total).toBe(2);
    expect(entries.items.reduce((total, item) => total + item.amount, 0)).toBe(270_000);
    expect((await services.cashService.getAccount(account.id)).balance).toBe(270_000);

    const batches = await services.imports.listBatches(10);
    expect(batches[0]).toMatchObject({ importType: 'settlements', successRows: 3 });

    const second = await services.settlementImportService.executeSettlements(
      await services.settlementImportService.previewSettlements(
        data,
        mapping,
        store.id,
        account.id,
      ),
    );
    expect(second.settlementCount).toBe(0);
    expect((await services.cashService.getAccount(account.id)).balance).toBe(270_000);
  });

  it('menghitung total penjualan bila kolomnya tidak diisi pada file', async () => {
    const { services, store, account } = await seed();
    const headers = ['No Settlement', 'Tanggal Pencairan', 'Total Potongan', 'Total Pencairan'];
    const mapping = autoDetectMappingFor(headers, 'settlements');
    const data = tabular('pencairan-ringkas.csv', headers, [
      ['ST-9', '2026-02-06', '15000', '85000'],
    ]);
    const preview = await services.settlementImportService.previewSettlements(
      data,
      mapping,
      store.id,
      account.id,
    );
    expect(preview.candidates[0]).toMatchObject({ grossSales: 100_000, totalDeductions: 15_000 });
    await services.settlementImportService.executeSettlements(preview);
    const settlements = await services.settlements.list({ storeId: store.id, pageSize: 50 });
    expect(settlements.items[0]).toMatchObject({ grossSales: 100_000, totalPayout: 85_000 });
  });
});
