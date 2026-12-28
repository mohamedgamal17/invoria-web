import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-customer-header',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-header.component.html',
})
export class CustomerHeaderComponent {
  readonly plusIcon = Plus;
  readonly create = output<void>();
}
