import { DecimalPipe, SlicePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

import { IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS, IV_TABLE_COMPONENTS } from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';

@Component({
  selector: 'app-order-details-return-items-tab',
  standalone: true,
  imports: [
    DecimalPipe,
    SlicePipe,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_TABLE_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-details-return-items-tab.component.html',
})
export class OrderDetailsReturnItemsTabComponent {
  readonly order = input.required<UiOrder>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  readonly viewReturn = output<string>();

  protected readonly arrowRightIcon = ArrowRight;

  navigateToReturn(): void {
    const returnId = this.order().returnId;
    if (returnId) {
      this.viewReturn.emit(returnId);
    }
  }
}
