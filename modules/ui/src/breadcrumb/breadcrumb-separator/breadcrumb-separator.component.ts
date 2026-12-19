import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Custom separator element (`iv-breadcrumb-separator`) placed between `<iv-breadcrumb-item>` entries.
 */
@Component({
  selector: 'iv-breadcrumb-separator',
  standalone: true,
  templateUrl: './breadcrumb-separator.component.html',
  styleUrl: './breadcrumb-separator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    class: 'iv-breadcrumb__separator',
  },
})
export class IvBreadcrumbSeparatorComponent extends IvBaseComponent {}
