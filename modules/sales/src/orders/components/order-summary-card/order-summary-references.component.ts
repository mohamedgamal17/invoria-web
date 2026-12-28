import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Check, Copy, LucideAngularModule } from 'lucide-angular';

import { IV_BUTTON_COMPONENTS, IvTooltipDirective } from '@invoria/ui';
import { createClipboardNotifier } from '@invoria/utils';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';

@Component({
  selector: 'app-order-summary-references',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IvTooltipDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-summary-references.component.html',
})
export class OrderSummaryReferencesComponent {
  readonly order = input.required<UiOrder>();

  protected readonly copyIcon = Copy;
  protected readonly checkIcon = Check;

  private readonly clipboard = createClipboardNotifier();
  readonly copiedKey = this.clipboard.copiedKey;

  copy(value: string, key: string): void {
    this.clipboard.copy(value, key);
  }
}
