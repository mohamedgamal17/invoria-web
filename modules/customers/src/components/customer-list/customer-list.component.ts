import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Eye, LucideAngularModule, MoreVertical, Pencil, User, Users } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_ITEM_COMPONENTS,
  IV_MENU_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IvMenuComponent,
  IvPaginatorComponent,
  IvSkeletonComponent,
  type IvPaginatorPageEvent,
} from '@invoria/ui';
import type { Customer } from '@invoria/customers/models/customer.entity';
import { DEFAULT_PAGE_SIZE_OPTIONS, type PaginatorPageEvent } from '@invoria/utils';
import { CustomerSummaryDrawerComponent } from '../customer-summary-drawer/customer-summary-drawer.component';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    ...IV_BUTTON_COMPONENTS,
    ...IV_CARD_COMPONENTS,
    ...IV_EMPTY_STATE_COMPONENTS,
    ...IV_ITEM_COMPONENTS,
    ...IV_MENU_COMPONENTS,
    ...IV_TABLE_COMPONENTS,
    IvPaginatorComponent,
    IvSkeletonComponent,
    CustomerSummaryDrawerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-list.component.html',
  host: { class: 'block' },
})
export class CustomerListComponent {
  readonly customers = input.required<Customer[]>();
  readonly totalRecords = input.required<number>();
  readonly first = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly isListLoading = input.required<boolean>();
  readonly pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  readonly viewCustomer = output<Customer>();
  readonly editCustomer = output<Customer>();
  readonly pageChange = output<PaginatorPageEvent>();
  readonly clearFilters = output<void>();

  protected readonly viewIcon = Eye;
  protected readonly moreActionsIcon = MoreVertical;
  protected readonly editIcon = Pencil;
  protected readonly customerIcon = User;
  protected readonly usersIcon = Users;

  private readonly actionsMenu = viewChild<IvMenuComponent>('actionsMenu');

  readonly selectedCustomer = signal<Customer | null>(null);
  readonly isSummaryDrawerOpen = signal(false);
  readonly activeMenuCustomer = signal<Customer | null>(null);
  readonly isActionsMenuOpen = signal(false);

  protected readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, index) => index);
  });

  openCustomerSummary(customer: Customer): void {
    this.selectedCustomer.set(customer);
    this.isSummaryDrawerOpen.set(true);
  }

  isCustomerSelected(customer: Customer): boolean {
    return this.isSummaryDrawerOpen() && this.selectedCustomer()?.id === customer.id;
  }

  isCustomerMenuOpen(customer: Customer): boolean {
    return this.isActionsMenuOpen() && this.activeMenuCustomer()?.id === customer.id;
  }

  onActionsTriggerClick(event: Event, customer: Customer): void {
    event.stopPropagation();
    const triggerElement = event.currentTarget as HTMLElement;

    if (this.isActionsMenuOpen() && this.activeMenuCustomer()?.id === customer.id) {
      this.actionsMenu()?.hide();
      return;
    }

    this.activeMenuCustomer.set(customer);
    this.actionsMenu()?.show(triggerElement);
  }

  onActionsMenuClosed(): void {
    this.activeMenuCustomer.set(null);
  }

  onMenuViewDetails(): void {
    const customer = this.activeMenuCustomer();
    if (!customer) {
      return;
    }
    this.viewCustomer.emit(customer);
  }

  onMenuEditCustomer(): void {
    const customer = this.activeMenuCustomer();
    if (!customer) {
      return;
    }
    this.editCustomer.emit(customer);
  }

  onSummaryViewFullDetails(customer: Customer): void {
    this.viewCustomer.emit(customer);
  }

  onSummaryEditCustomer(customer: Customer): void {
    this.editCustomer.emit(customer);
  }

  onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
    });
  }
}
