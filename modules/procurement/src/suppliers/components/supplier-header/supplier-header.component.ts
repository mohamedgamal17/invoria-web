import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-supplier-header',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './supplier-header.component.html',
})
export class SupplierHeaderComponent {
  title = input('Suppliers');
  description = input('Manage procurement suppliers, codes, and contact details.');
  eyebrow = input('Procurement');
  create = output<void>();

  protected readonly plusIcon = Plus;
}
