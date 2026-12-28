import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LucideAngularModule, Pencil } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS, IvDividerComponent } from '@invoria/ui';

import type { Customer } from '@invoria/customers/models/customer.entity';

@Component({
  selector: 'app-customer-details-profile',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IvDividerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-details-profile.component.html',
})
export class CustomerDetailsProfileComponent {
  readonly customer = input.required<Customer>();
  readonly edit = output<void>();

  protected readonly editIcon = Pencil;
}
