import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, type Routes } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { NavbarBreadcrumbService } from './navbar-breadcrumb.service';

@Component({ template: '' })
class StubRouteComponent {}

const routes: Routes = [
  { path: '', pathMatch: 'full', component: StubRouteComponent },
  { path: 'products', component: StubRouteComponent },
  { path: 'products/new', component: StubRouteComponent },
  { path: 'products/:id', component: StubRouteComponent },
  { path: 'products/:id/edit', component: StubRouteComponent },
  { path: 'orders', component: StubRouteComponent },
  { path: 'orders/reports/sales', component: StubRouteComponent },
  { path: 'procurement/reports/completion/metrics', component: StubRouteComponent },
  { path: 'customers', component: StubRouteComponent },
];

describe('NavbarBreadcrumbService', () => {
  let service: NavbarBreadcrumbService;
  let router: Router;

  beforeEach(async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
    router = TestBed.inject(Router);
    service = TestBed.inject(NavbarBreadcrumbService);
  });

  it('returns Dashboard for the root route', async () => {
    await router.navigateByUrl('/');
    expect(service.items()).toEqual([{ label: 'Dashboard' }]);
  });

  it('returns group and listing label for listing routes', async () => {
    await router.navigateByUrl('/products');
    expect(service.items()).toEqual([{ label: 'Inventory' }, { label: 'Products' }]);
  });

  it('ignores query params when resolving breadcrumbs', async () => {
    await router.navigateByUrl('/customers?page=2&pageSize=25');
    expect(service.items()).toEqual([{ label: 'CRM' }, { label: 'Customers' }]);
  });

  it('includes clickable parent listing item for report and metrics routes', async () => {
    await router.navigateByUrl('/orders/reports/sales');
    expect(service.items()).toEqual([
      { label: 'Sales' },
      { label: 'Orders', routerLink: ['/orders'] },
      { label: 'Sales report' },
    ]);

    await router.navigateByUrl('/procurement/reports/completion/metrics');
    expect(service.items()).toEqual([
      { label: 'Procurement' },
      { label: 'Purchase Orders', routerLink: ['/procurement'] },
      { label: 'Completion metrics' },
    ]);
  });

  it('builds create, details, and edit trails for entity routes', async () => {
    await router.navigateByUrl('/products/new');
    expect(service.items()).toEqual([
      { label: 'Inventory' },
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Create' },
    ]);

    await router.navigateByUrl('/products/prod-42');
    expect(service.items()).toEqual([
      { label: 'Inventory' },
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Details' },
    ]);

    await router.navigateByUrl('/products/prod-42/edit');
    expect(service.items()).toEqual([
      { label: 'Inventory' },
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Details', routerLink: ['/products', 'prod-42'] },
      { label: 'Edit' },
    ]);
  });

  it('supports override items and clears them automatically on navigation', async () => {
    await router.navigateByUrl('/products/prod-42');
    service.setOverride([
      { label: 'Inventory' },
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Widget Pro' },
    ]);
    expect(service.items()[2]).toEqual({ label: 'Widget Pro' });

    await router.navigateByUrl('/orders');
    expect(service.items()).toEqual([{ label: 'Sales' }, { label: 'Orders' }]);
  });
});
