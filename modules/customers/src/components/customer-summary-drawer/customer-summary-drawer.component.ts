import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import {
  ArrowRight,
  Clock,
  IdCard,
  LucideAngularModule,
  Pencil,
  User,
} from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_DRAWER_COMPONENTS } from '@invoria/ui';
import type { Customer } from '@invoria/customers/models/customer.entity';

@Component({
  selector: 'app-customer-summary-drawer',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    ...IV_DRAWER_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
  ],
  templateUrl: './customer-summary-drawer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerSummaryDrawerComponent {
  protected readonly customerIcon = User;
  protected readonly identityIcon = IdCard;
  protected readonly activityIcon = Clock;
  protected readonly editIcon = Pencil;
  protected readonly arrowRightIcon = ArrowRight;

  readonly visible = model<boolean>(false);
  readonly customer = input<Customer | null>(null);
  readonly viewFullDetails = output<Customer>();
  readonly editCustomer = output<Customer>();

  closeDrawer(): void {
    this.visible.set(false);
  }

  onViewFullDetails(): void {
    const currentCustomer = this.customer();
    if (!currentCustomer) {
      return;
    }
    this.visible.set(false);
    this.viewFullDetails.emit(currentCustomer);
  }

  onEditCustomer(): void {
    const currentCustomer = this.customer();
    if (!currentCustomer) {
      return;
    }
    this.visible.set(false);
    this.editCustomer.emit(currentCustomer);
  }
}
