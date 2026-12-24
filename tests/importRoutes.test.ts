import { describe, expect, it } from 'vitest';
import { APP_ROUTES } from '@/app/pages';
import { IMPORT_TYPE_LABELS } from '@/app/labels';
import { IMPORT_TYPES } from '@/types/entities';
import {
  autoDetectMappingFor,
  importFieldsFor,
  validateMappingFor,
} from '@/core/import-export/importFields';

describe('rute import marketplace', () => {
  it('mendaftarkan rute import aktif tanpa fitur yang dihapus', () => {
    const paths = APP_ROUTES.map((route) => route.path);
    expect(paths).toContain('/orders/import');
    expect(paths).toContain('/finance/settlements/import');
    expect(paths).toContain('/imports/templates');
    expect(paths).toContain('/imports/templates/new');
    expect(paths).toContain('/imports/templates/:id/edit');

    for (const removed of [
      '/finance/fees/import',
      '/finance/fees',
      '/finance/ads',
      '/production',
      '/materials',
    ]) {
      expect(paths).not.toContain(removed);
    }

    expect(paths.indexOf('/finance/settlements/import')).toBeLessThan(
      paths.indexOf('/finance/settlements/new'),
    );
    expect(paths.indexOf('/imports/templates/new')).toBeLessThan(
      paths.indexOf('/imports/templates/:id/edit'),
    );

    for (const path of [
      '/finance/settlements/import',
      '/imports/templates',
      '/imports/templates/new',
    ]) {
      expect(paths.filter((item) => item === path)).toHaveLength(1);
    }
  });

  it('menyediakan label hanya untuk jenis import pesanan dan settlement', () => {
    expect([...IMPORT_TYPES]).toEqual(['orders', 'settlements']);
    expect(IMPORT_TYPE_LABELS.orders).toBe('Pesanan');
    expect(IMPORT_TYPE_LABELS.settlements).toBe('Settlement');
    expect(IMPORT_TYPE_LABELS.fees).toBeUndefined();
  });

  it('mendeteksi header camelCase dan memvalidasi field tiap jenis import', () => {
    const orderHeaders = ['orderId', 'orderDate', 'status', 'sku', 'quantity', 'unitPrice'];
    const orderMapping = autoDetectMappingFor(orderHeaders, 'orders');
    expect(orderMapping).toMatchObject({
      orderId: 'orderId',
      orderDate: 'orderDate',
      status: 'status',
      sku: 'sku',
      quantity: 'quantity',
      unitPrice: 'unitPrice',
    });
    expect(validateMappingFor(orderMapping, orderHeaders, 'orders')).toEqual([]);

    const settlementHeaders = [
      'settlementNo',
      'settlementDate',
      'totalDeductions',
      'totalPayout',
      'settlementStatus',
    ];
    const settlementMapping = autoDetectMappingFor(settlementHeaders, 'settlements');
    expect(settlementMapping).toMatchObject({
      settlementNo: 'settlementNo',
      settlementDate: 'settlementDate',
      totalDeductions: 'totalDeductions',
      totalPayout: 'totalPayout',
      settlementStatus: 'settlementStatus',
    });
    expect(validateMappingFor(settlementMapping, settlementHeaders, 'settlements')).toEqual([]);

    expect(importFieldsFor('orders').some((field) => field.key === 'sku')).toBe(true);
    expect(importFieldsFor('settlements').some((field) => field.key === 'totalPayout')).toBe(true);
  });
});
