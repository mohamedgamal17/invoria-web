import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IV_BREADCRUMB_COMPONENTS, type IvBreadcrumbSeparator } from '@invoria/ui';

export type ProductsBreadcrumbItem = {
  label: string;
  routerLink?: string[];
};

@Component({
  selector: 'app-products-breadcrumb',
  standalone: true,
  imports: [...IV_BREADCRUMB_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products-breadcrumb.component.html',
})
export class ProductsBreadcrumbComponent {
  readonly items = input.required<ProductsBreadcrumbItem[]>();
  readonly separator = input<IvBreadcrumbSeparator>('chevron');
  readonly maxItems = input<number | null>(null);
}
