import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import {
  ArrowRight,
  Banknote,
  Boxes,
  Clock,
  Lock,
  LucideAngularModule,
  Package,
  PackageCheck,
  PackageX,
  Pencil,
  TriangleAlert,
  Warehouse,
} from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_DRAWER_COMPONENTS, IV_TAG_COMPONENTS } from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE, formatCurrency, formatNumber } from '@invoria/utils';
import type { Product } from '@invoria/catalog/models/product.entity';

@Component({
  selector: 'app-product-summary-drawer',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    ...IV_DRAWER_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
    ...IV_TAG_COMPONENTS,
  ],
  templateUrl: './product-summary-drawer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductSummaryDrawerComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  protected readonly productIcon = Package;
  protected readonly pricingIcon = Banknote;
  protected readonly inventoryIcon = Boxes;
  protected readonly actualStockIcon = Warehouse;
  protected readonly reservedStockIcon = Lock;
  protected readonly activityIcon = Clock;
  protected readonly editIcon = Pencil;
  protected readonly arrowRightIcon = ArrowRight;

  readonly visible = model<boolean>(false);
  readonly product = input<Product | null>(null);
  readonly viewFullDetails = output<Product>();
  readonly editProduct = output<Product>();

  readonly availableQuantity = computed(() => {
    const currentProduct = this.product();
    if (!currentProduct) {
      return 0;
    }
    return currentProduct.stock.actualQuantity - currentProduct.stock.reservedQuantity;
  });

  readonly stockTone = computed<'success' | 'warning' | 'danger'>(() => {
    const currentProduct = this.product();
    if (!currentProduct || currentProduct.stock.actualQuantity === 0) {
      return 'danger';
    }
    if (this.availableQuantity() <= 0) {
      return 'warning';
    }
    return 'success';
  });

  readonly availableValueClass = computed(() => {
    const tone = this.stockTone();
    if (tone === 'danger') {
      return 'text-danger';
    }
    if (tone === 'warning') {
      return 'text-warning';
    }
    return 'text-success';
  });

  readonly availableStockIcon = computed(() => {
    const currentProduct = this.product();
    if (!currentProduct || currentProduct.stock.actualQuantity === 0) {
      return PackageX;
    }
    if (this.availableQuantity() <= 0) {
      return TriangleAlert;
    }
    return PackageCheck;
  });

  readonly stockStatusLabel = computed(() => {
    const currentProduct = this.product();
    if (!currentProduct || currentProduct.stock.actualQuantity === 0) {
      return 'Out of stock';
    }
    if (this.availableQuantity() <= 0) {
      return 'Fully reserved';
    }
    return 'In stock';
  });

  readonly formattedPrice = computed(() => {
    const currentProduct = this.product();
    return formatCurrency(currentProduct?.price ?? 0, this.currencyCode());
  });

  readonly formattedAvailableQuantity = computed(() => formatNumber(this.availableQuantity()));

  readonly formattedActualQuantity = computed(() =>
    formatNumber(this.product()?.stock.actualQuantity ?? 0),
  );

  readonly formattedReservedQuantity = computed(() =>
    formatNumber(this.product()?.stock.reservedQuantity ?? 0),
  );

  closeDrawer(): void {
    this.visible.set(false);
  }

  onViewFullDetails(): void {
    const currentProduct = this.product();
    if (!currentProduct) {
      return;
    }
    this.visible.set(false);
    this.viewFullDetails.emit(currentProduct);
  }

  onEditProduct(): void {
    const currentProduct = this.product();
    if (!currentProduct) {
      return;
    }
    this.visible.set(false);
    this.editProduct.emit(currentProduct);
  }
}
