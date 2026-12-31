import { DatePipe, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  Eye,
  LucideAngularModule,
  MoreVertical,
  Package,
  Pencil,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_ITEM_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_MENU_COMPONENTS,
  IV_PAGINATOR_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvMenuComponent,
  type IvPaginatorPageEvent,
  type IvTagTone,
} from '@invoria/ui';
import {
  createDebouncedInput,
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  formatCurrency,
  type PaginatorPageEvent,
} from '@invoria/utils';
import type { Product } from '@invoria/catalog/models/product.entity';
import { ProductSummaryDrawerComponent } from '../product-summary-drawer/product-summary-drawer.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    DatePipe,
    NgTemplateOutlet,
    LucideAngularModule,
    ...IV_CARD_COMPONENTS,
    ...IV_TABLE_COMPONENTS,
    ...IV_TABLE_FILTER_COMPONENTS,
    ...IV_INPUT_COMPONENTS,
    ...IV_LABEL_COMPONENTS,
    ...IV_PAGINATOR_COMPONENTS,
    ...IV_SKELETON_COMPONENTS,
    ...IV_EMPTY_STATE_COMPONENTS,
    ...IV_ITEM_COMPONENTS,
    ...IV_MENU_COMPONENTS,
    ...IV_TAG_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
    ProductSummaryDrawerComponent,
  ],
  templateUrl: './product-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ProductListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  protected readonly viewIcon = Eye;
  protected readonly moreActionsIcon = MoreVertical;
  protected readonly editIcon = Pencil;
  protected readonly emptyIcon = Package;
  protected readonly productIcon = Package;
  protected readonly resetIcon = RotateCcw;
  protected readonly filterIcon = SlidersHorizontal;
  protected readonly searchIcon = Search;
  protected readonly clearIcon = X;

  products = input.required<Product[]>();
  totalRecords = input.required<number>();
  first = input.required<number>();
  pageSize = input.required<number>();
  isListLoading = input.required<boolean>();
  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);
  nameFilter = input<string>('');

  readonly skeletonRows = computed(() =>
    Array.from({ length: Math.min(Math.max(this.pageSize(), 3), 8) }, (_, index) => index),
  );

  viewProduct = output<Product>();
  editProduct = output<Product>();
  pageChange = output<PaginatorPageEvent>();
  filtersChange = output<{ name: string }>();
  clearFilters = output<void>();

  private readonly debouncedName = createDebouncedInput(this.nameFilter, (nameValue: string) =>
    this.filtersChange.emit({ name: nameValue }),
  );

  readonly localName = this.debouncedName.value;
  readonly activeFilterCount = computed(() => (this.localName().trim() ? 1 : 0));

  private readonly actionsMenu = viewChild<IvMenuComponent>('actionsMenu');

  readonly selectedProduct = signal<Product | null>(null);
  readonly isSummaryDrawerOpen = signal(false);
  readonly activeMenuProduct = signal<Product | null>(null);
  readonly isActionsMenuOpen = signal(false);

  openProductSummary(product: Product): void {
    this.selectedProduct.set(product);
    this.isSummaryDrawerOpen.set(true);
  }

  isProductMenuOpen(product: Product): boolean {
    return this.isActionsMenuOpen() && this.activeMenuProduct()?.id === product.id;
  }

  onActionsTriggerClick(event: Event, product: Product): void {
    event.stopPropagation();
    const triggerElement = event.currentTarget as HTMLElement;

    if (this.isActionsMenuOpen() && this.activeMenuProduct()?.id === product.id) {
      this.actionsMenu()?.hide();
      return;
    }

    this.activeMenuProduct.set(product);
    this.actionsMenu()?.show(triggerElement);
  }

  onActionsMenuClosed(): void {
    this.activeMenuProduct.set(null);
  }

  onMenuViewDetails(): void {
    const product = this.activeMenuProduct();
    if (!product) {
      return;
    }
    this.viewProduct.emit(product);
  }

  onMenuEditProduct(): void {
    const product = this.activeMenuProduct();
    if (!product) {
      return;
    }
    this.editProduct.emit(product);
  }

  onSummaryViewFullDetails(product: Product): void {
    this.viewProduct.emit(product);
  }

  onSummaryEditProduct(product: Product): void {
    this.editProduct.emit(product);
  }

  isProductSelected(product: Product): boolean {
    return this.isSummaryDrawerOpen() && this.selectedProduct()?.id === product.id;
  }

  getStockSeverity(product: Product): 'success' | 'warn' | 'danger' {
    if (product.stock.actualQuantity === 0) return 'danger';
    if (product.stock.actualQuantity - product.stock.reservedQuantity <= 0) return 'warn';
    return 'success';
  }

  getStockTone(product: Product): IvTagTone {
    const severity = this.getStockSeverity(product);
    return severity === 'warn' ? 'warning' : severity;
  }

  stockStatusLabel(product: Product): string {
    if (product.stock.actualQuantity === 0) return 'Out of stock';
    const available = product.stock.actualQuantity - product.stock.reservedQuantity;
    if (available <= 0) return 'Fully reserved';
    return 'In stock';
  }

  availableQuantity(product: Product): number {
    return product.stock.actualQuantity - product.stock.reservedQuantity;
  }

  formatPrice(price: number): string {
    return formatCurrency(price, this.currencyCode());
  }

  onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
      pageCount: event.pageCount,
    });
  }

  onNameInput(value: string): void {
    this.debouncedName.set(value);
  }

  onClearFilters(): void {
    this.clearFilters.emit();
  }
}
