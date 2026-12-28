import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-order-header',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-header.component.html',
})
export class OrderHeaderComponent {
  readonly title = input('Orders');
  readonly description = input('Manage and track your customer orders from creation to delivery.');
  readonly create = output<void>();

  protected readonly plusIcon = Plus;
}
