import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, Pencil } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS } from '@invoria/ui';

import type { Supplier } from '@invoria/procurement/suppliers/models/supplier.entity';

@Component({
  selector: 'app-supplier-details-profile',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './supplier-details-profile.component.html',
})
export class SupplierDetailsProfileComponent {
  readonly supplier = input.required<Supplier>();
  readonly edit = output<void>();

  protected readonly pencilIcon = Pencil;
}
