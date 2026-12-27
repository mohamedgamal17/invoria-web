import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-product-header',
  standalone: true,
  imports: [...IV_PAGE_HEADER_COMPONENTS, ...IV_BUTTON_COMPONENTS, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-header.component.html',
})
export class ProductHeaderComponent {
  protected readonly plusIcon = Plus;

  readonly create = output<void>();
}
