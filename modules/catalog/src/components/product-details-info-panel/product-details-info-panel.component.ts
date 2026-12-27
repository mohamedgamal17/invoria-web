import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { LucideAngularModule, Pencil } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_STAT_CARD_COMPONENTS,
  IV_TAG_COMPONENTS,
  type IvStatTone,
  type IvTagTone,
} from '@invoria/ui';
import type { Product } from '@invoria/catalog/models/product.entity';
import { DEFAULT_CURRENCY_CODE, formatCurrency } from '@invoria/utils';

@Component({
  selector: 'app-product-details-info-panel',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    ...IV_CARD_COMPONENTS,
    ...IV_STAT_CARD_COMPONENTS,
    ...IV_TAG_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-details-info-panel.component.html',
})
export class ProductDetailsInfoPanelComponent {
  protected readonly editIcon = Pencil;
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

  readonly stockStatTone = computed<IvStatTone>(() => {
    const tone = this.stockTone();
    if (tone === 'danger' || tone === 'warning' || tone === 'success') {
      return tone;
    }
    return 'neutral';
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

  readonly formattedPrice = computed(() => formatCurrency(this.product().price, this.currencyCode()));
}
