import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import {
  Banknote,
  Boxes,
  Lock,
  LucideAngularModule,
  PackageCheck,
  PackageX,
  Pencil,
  TriangleAlert,
  Warehouse,
} from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvDividerComponent,
  type IvTagTone,
} from '@invoria/ui';
import type { Product } from '@invoria/catalog/models/product.entity';
import { DEFAULT_CURRENCY_CODE, formatCurrency, formatNumber } from '@invoria/utils';

@Component({
  selector: 'app-product-details-info-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    ...IV_CARD_COMPONENTS,
    ...IV_TAG_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
    IvDividerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-details-info-panel.component.html',
})
export class ProductDetailsInfoPanelComponent {
  protected readonly editIcon = Pencil;
  protected readonly pricingIcon = Banknote;
  protected readonly inventoryIcon = Boxes;
  protected readonly actualStockIcon = Warehouse;
  protected readonly reservedStockIcon = Lock;
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);

  readonly product = input.required<Product>();
  readonly edit = output<void>();

  readonly availableQuantity = computed(
    () => this.product().stock.actualQuantity - this.product().stock.reservedQuantity,
  );

  readonly stockTone = computed<IvTagTone>(() => {
    const { actualQuantity } = this.product().stock;
    if (actualQuantity === 0) {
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

  readonly formattedAvailableQuantity = computed(() => formatNumber(this.availableQuantity()));

  readonly formattedActualQuantity = computed(() =>
    formatNumber(this.product().stock.actualQuantity),
  );

  readonly formattedReservedQuantity = computed(() =>
    formatNumber(this.product().stock.reservedQuantity),
  );

  readonly availableStockIcon = computed(() => {
    if (this.product().stock.actualQuantity === 0) {
      return PackageX;
    }
    if (this.availableQuantity() <= 0) {
      return TriangleAlert;
    }
    return PackageCheck;
  });

  readonly stockStatusLabel = computed(() => {
    if (this.product().stock.actualQuantity === 0) {
      return 'Out of stock';
    }
    if (this.availableQuantity() <= 0) {
      return 'Fully reserved';
    }
    return 'In stock';
  });

  readonly formattedPrice = computed(() =>
    formatCurrency(this.product().price, this.currencyCode()),
  );
}
