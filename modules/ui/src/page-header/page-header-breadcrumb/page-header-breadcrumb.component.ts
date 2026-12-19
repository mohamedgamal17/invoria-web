import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Breadcrumb slot (`iv-page-header-breadcrumb`) inside `<iv-page-header>`. */
@Component({
  selector: 'iv-page-header-breadcrumb',
  standalone: true,
  templateUrl: './page-header-breadcrumb.component.html',
  styleUrl: './page-header-breadcrumb.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvPageHeaderBreadcrumbComponent extends IvBaseComponent {}
