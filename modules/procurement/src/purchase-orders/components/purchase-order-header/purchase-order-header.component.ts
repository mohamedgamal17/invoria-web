import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-purchase-order-header',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './purchase-order-header.component.html',
})
export class PurchaseOrderHeaderComponent {
  title = input('Purchase orders');
  description = input('Review supplier purchase orders, amounts, and workflow state.');
  /** Hide until a create route exists. */
  showCreate = input(false);
  create = output<void>();

  protected readonly plusIcon = Plus;
}
