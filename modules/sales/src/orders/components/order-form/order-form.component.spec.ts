import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { OrderFormComponent } from './order-form.component';
import type { OrderItem } from '@invoria/sales/orders/models/order.entity';
import type { Customer } from '@invoria/customers';
import type { Product } from '@invoria/catalog';
import { PaymentType } from '@invoria/sales/orders/models/order-payment.enums';

describe('OrderFormComponent', () => {
  let fixture: ComponentFixture<OrderFormComponent>;
  let component: OrderFormComponent;

  const customer: Customer = {
    id: 'c1',
    name: 'Alice',
    createdAt: '2026-01-01T00:00:00.000Z',
  };

  const widget: Product = {
    id: 'prod_1',
    name: 'Widget',
    price: 10,
    stock: { actualQuantity: 0, reservedQuantity: 0 },
    createdAt: '',
  };

  const validItem: OrderItem = {
    id: 'line-1',
    productId: 'prod_1',
    quantity: 1,
    price: 10,
    product: widget,
  };

  function selectCustomer(): void {
    component.orderForm.controls.customer.setValue(customer);
  }

  beforeEach(async () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      },
    );

    await TestBed.configureTestingModule({
      imports: [OrderFormComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('defaults to the info tab in both create and edit modes', () => {
    expect(component.activeTab()).toBe('info');

    fixture.componentRef.setInput('mode', 'edit');
    fixture.detectChanges();
    expect(component.activeTab()).toBe('info');
  });

  it('onTabChange switches between info and items tabs', () => {
    component.onTabChange('items');
    expect(component.activeTab()).toBe('items');

    component.onTabChange('info');
    expect(component.activeTab()).toBe('info');
  });

  it('formSubmit in create mode without a customer focuses info tab and sets formError', () => {
    const submitSpy = vi.fn();
    component.submit.subscribe(submitSpy);
    component.activeTab.set('items');

    component.formSubmit(new Event('submit'));

    expect(submitSpy).not.toHaveBeenCalled();
    expect(component.activeTab()).toBe('info');
    expect(component.hasCustomerError()).toBe(true);
    expect(component.formError()).toContain('customer');
  });

  it('formSubmit in create mode without items focuses items tab and sets formError', () => {
    const submitSpy = vi.fn();
    component.submit.subscribe(submitSpy);
    selectCustomer();
    component.activeTab.set('info');

    component.formSubmit(new Event('submit'));

    expect(submitSpy).not.toHaveBeenCalled();
    expect(component.activeTab()).toBe('items');
    expect(component.formError()).toContain('product');
  });

  it('formSubmit emits the validated payload from either tab in create mode', () => {
    const submitSpy = vi.fn();
    component.submit.subscribe(submitSpy);
    selectCustomer();
    fixture.componentRef.setInput('initialItems', [validItem]);
    fixture.detectChanges();
    component.orderForm.controls.paymentType.setValue(PaymentType.Debt);
    component.activeTab.set('info');

    component.formSubmit(new Event('submit'));

    expect(submitSpy).toHaveBeenCalledWith({
      customerId: 'c1',
      paymentType: PaymentType.Debt,
      items: [validItem],
    });
  });

  it('propagates line item edits to the page through itemsChange', () => {
    fixture.componentRef.setInput('initialItems', [validItem]);
    fixture.detectChanges();
    const itemsChangeSpy = vi.fn();
    component.itemsChange.subscribe(itemsChangeSpy);

    component.orderForm.controls.items.at(0).controls.quantity.setValue(3);

    expect(itemsChangeSpy).toHaveBeenCalled();
    const emitted = itemsChangeSpy.mock.calls[0][0] as OrderItem[];
    expect(emitted[0].quantity).toBe(3);
  });

  it('seeds the customer control from the initial customer', () => {
    component.orderForm.controls.customer.setValue(null);
    fixture.componentRef.setInput('initialCustomer', customer);
    fixture.detectChanges();

    expect(component.orderForm.controls.customer.value).toEqual(customer);
  });

  it('emits customerDropdownOpen and productDropdownOpen only when opening', () => {
    const customerOpenSpy = vi.fn();
    const productOpenSpy = vi.fn();
    component.customerDropdownOpen.subscribe(customerOpenSpy);
    component.productDropdownOpen.subscribe(productOpenSpy);

    component.onCustomerOpenChange(false);
    component.onProductOpenChange(false);
    expect(customerOpenSpy).not.toHaveBeenCalled();
    expect(productOpenSpy).not.toHaveBeenCalled();

    component.onCustomerOpenChange(true);
    component.onProductOpenChange(true);
    expect(customerOpenSpy).toHaveBeenCalledTimes(1);
    expect(productOpenSpy).toHaveBeenCalledTimes(1);
  });

  it('onCustomerCleared emits an empty customer search query', () => {
    const searchCustomersSpy = vi.fn();
    component.searchCustomers.subscribe(searchCustomersSpy);

    component.onCustomerCleared();

    expect(searchCustomersSpy).toHaveBeenCalledWith({ query: '' });
  });

  describe('line items', () => {
    beforeEach(() => {
      component.orderForm.controls.product.setValue(widget);
    });

    it('addItem appends the selected product and resets the draft row', () => {
      component.onProductSelect(widget);
      component.orderForm.controls.quantity.setValue(2);

      expect(component.draftLineSubtotal()).toBe(20);
      component.addItem();

      expect(component.orderForm.controls.items.length).toBe(1);
      expect(component.orderForm.controls.items.at(0).getRawValue()).toEqual({
        id: '',
        productId: 'prod_1',
        product: widget,
        quantity: 2,
        price: 10,
      });
      expect(component.liveTotalAmount()).toBe(20);
      expect(component.orderForm.controls.product.value).toBeNull();
    });

    it('addItem merges quantity when the product is already in the draft', () => {
      component.onProductSelect(widget);
      component.orderForm.controls.quantity.setValue(2);
      component.addItem();

      component.orderForm.controls.product.setValue(widget);
      component.orderForm.controls.quantity.setValue(3);
      component.addItem();

      expect(component.orderForm.controls.items.length).toBe(1);
      expect(component.orderForm.controls.items.at(0).controls.quantity.value).toBe(5);
      expect(component.liveTotalAmount()).toBe(50);
    });

    it('removeItem drops the row at the given index', () => {
      fixture.componentRef.setInput('initialItems', [
        validItem,
        { ...validItem, id: 'line-2', productId: 'prod_2' },
      ]);
      fixture.detectChanges();

      component.removeItem(0);

      expect(
        component.orderForm.controls.items.getRawValue().map((lineItem) => lineItem.productId),
      ).toEqual(['prod_2']);
    });

    it('addItem rejects invalid quantity or negative price with quickAddError', () => {
      component.onProductSelect(widget);
      component.orderForm.controls.quantity.setValue(0);
      component.addItem();

      expect(component.orderForm.controls.items.length).toBe(0);
      expect(component.quickAddError()).toContain('Quantity');

      component.orderForm.controls.quantity.setValue(1);
      component.orderForm.controls.price.setValue(-5);
      component.addItem();

      expect(component.orderForm.controls.items.length).toBe(0);
      expect(component.quickAddError()).toContain('price');
    });

    it('renders the order summary without a card wrapper with live product count, quantities, subtotal, and total', () => {
      const gadget: Product = {
        id: 'prod_2',
        name: 'Gadget',
        price: 25,
        stock: { actualQuantity: 10, reservedQuantity: 0 },
        createdAt: '',
      };

      fixture.componentRef.setInput('initialItems', [
        { ...validItem, quantity: 2, price: 10 },
        { id: 'line-2', productId: 'prod_2', quantity: 3, price: 25, product: gadget },
      ]);
      fixture.detectChanges();

      expect(component.lineItemsCount()).toBe(2);
      expect(component.totalItemsCount()).toBe(5);
      expect(component.liveSubtotal()).toBe(95);
      expect(component.liveTotalAmount()).toBe(95);

      const summarySection = fixture.nativeElement.querySelector(
        '[aria-label="Order summary"]',
      ) as HTMLElement | null;
      expect(summarySection).not.toBeNull();
      expect(summarySection?.tagName).toBe('SECTION');
      expect(summarySection?.closest('iv-card')).toBeNull();
      expect(summarySection?.querySelector('iv-stat-card')).toBeNull();
      const summaryText = summarySection?.textContent ?? '';
      expect(summaryText).toContain('Total products');
      expect(summaryText).toContain('Total quantities');
      expect(summaryText).toContain('Subtotal');
      expect(summaryText).toContain('Total');
      expect(summaryText).toContain('95.00');
    });

    it('renders the items tab without an inner iv-card wrapper', () => {
      component.onTabChange('items');
      fixture.detectChanges();

      const itemsPanel = fixture.nativeElement.querySelector(
        'iv-tab-panel[value="items"]',
      ) as HTMLElement | null;
      expect(itemsPanel).not.toBeNull();
      expect(itemsPanel?.querySelector('iv-card')).toBeNull();
    });

    it('addItem resets the product select control, clears the search query, and emits an empty search', () => {
      const searchProductsSpy = vi.fn();
      component.searchProducts.subscribe(searchProductsSpy);
      component.onTabChange('items');
      fixture.detectChanges();

      const productAutocomplete = fixture.debugElement.query(
        (node) =>
          node.name === 'iv-autocomplete' && node.attributes['domId'] === 'order-form-product',
      );
      expect(productAutocomplete).not.toBeNull();
      expect(productAutocomplete.componentInstance.clearQueryOnSelect()).toBe(true);

      component.onProductSelect(widget);
      component.orderForm.controls.quantity.setValue(2);
      component.addItem();

      expect(component.orderForm.controls.product.value).toBeNull();
      expect(component.orderForm.controls.quantity.value).toBe(1);
      expect(component.orderForm.controls.price.value).toBe(0);
      expect(searchProductsSpy).toHaveBeenCalledWith({ query: '' });
    });

    it('renders a product icon inside product dropdown options', () => {
      fixture.componentRef.setInput('products', [widget]);
      component.onTabChange('items');
      fixture.detectChanges();

      const productAutocomplete = fixture.debugElement.query(
        (node) =>
          node.name === 'iv-autocomplete' && node.attributes['domId'] === 'order-form-product',
      );
      expect(productAutocomplete).not.toBeNull();
      productAutocomplete.componentInstance.open.set(true);
      fixture.detectChanges();

      const optionIcon = document.body.querySelector(
        '.iv-autocomplete-panel__scroll iv-option lucide-icon',
      );
      expect(optionIcon).not.toBeNull();
      const optionText =
        document.body.querySelector('.iv-autocomplete-panel__scroll iv-option')?.textContent ?? '';
      expect(optionText).toContain('Widget');
    });

    it('renders a product icon container before the product name in the line items table', () => {
      fixture.componentRef.setInput('initialItems', [validItem]);
      component.onTabChange('items');
      fixture.detectChanges();

      const productCell = fixture.nativeElement.querySelector('iv-table-body iv-table-cell');
      expect(productCell).not.toBeNull();
      const iconContainer = productCell?.querySelector('[aria-hidden="true"] lucide-icon');
      expect(iconContainer).not.toBeNull();
      expect(productCell?.textContent).toContain('Widget');
    });
  });

  describe('submit button validity', () => {
    function getSubmitButton(): HTMLButtonElement | null {
      return fixture.nativeElement.querySelector('button[type="submit"]');
    }

    it('disables Create Order until customer, payment type, and at least one valid item are provided', () => {
      expect(component.isFormValid()).toBe(false);
      expect(getSubmitButton()?.disabled).toBe(true);

      // Customer only (no items)
      selectCustomer();
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(false);
      expect(getSubmitButton()?.disabled).toBe(true);

      // Items only (no customer)
      component.orderForm.controls.customer.setValue(null);
      fixture.componentRef.setInput('initialItems', [validItem]);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(false);
      expect(getSubmitButton()?.disabled).toBe(true);

      // Customer + PaymentType.Immediate (0) + valid item
      selectCustomer();
      component.orderForm.controls.paymentType.setValue(PaymentType.Immediate);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(true);
      expect(getSubmitButton()?.disabled).toBe(false);

      // PaymentType.Debt (1) remains valid
      component.orderForm.controls.paymentType.setValue(PaymentType.Debt);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(true);
      expect(getSubmitButton()?.disabled).toBe(false);
    });

    it('disables Create Order when line items become invalid, are removed, or while saving', () => {
      selectCustomer();
      fixture.componentRef.setInput('initialItems', [validItem]);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(true);
      expect(getSubmitButton()?.disabled).toBe(false);

      // Invalid quantity
      component.orderForm.controls.items.at(0).controls.quantity.setValue(0);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(false);
      expect(getSubmitButton()?.disabled).toBe(true);

      // Restore valid quantity, set invalid price
      component.orderForm.controls.items.at(0).controls.quantity.setValue(1);
      component.orderForm.controls.items.at(0).controls.price.setValue(-1);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(false);
      expect(getSubmitButton()?.disabled).toBe(true);

      // Restore valid price, check saving disables button
      component.orderForm.controls.items.at(0).controls.price.setValue(10);
      fixture.componentRef.setInput('saving', true);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(true);
      expect(getSubmitButton()?.disabled).toBe(true);

      // Stop saving, remove all items
      fixture.componentRef.setInput('saving', false);
      component.removeItem(0);
      fixture.detectChanges();
      expect(component.isFormValid()).toBe(false);
      expect(getSubmitButton()?.disabled).toBe(true);
    });
  });

  describe('edit mode', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('mode', 'edit');
      selectCustomer();
      fixture.detectChanges();
    });

    it('formSubmit emits submit when items are valid', () => {
      const submitSpy = vi.fn();
      component.submit.subscribe(submitSpy);
      fixture.componentRef.setInput('initialItems', [validItem]);
      fixture.detectChanges();

      component.formSubmit(new Event('submit'));

      expect(submitSpy).toHaveBeenCalled();
    });

    it('formSubmit with no line items switches to items tab, sets formError, and does not emit', () => {
      const submitSpy = vi.fn();
      component.submit.subscribe(submitSpy);
      fixture.componentRef.setInput('initialItems', []);
      fixture.detectChanges();

      component.formSubmit(new Event('submit'));

      expect(submitSpy).not.toHaveBeenCalled();
      expect(component.activeTab()).toBe('items');
      expect(component.formError()).toContain('product');
    });
  });
});
