import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Title slot (`iv-page-header-title`) inside `<iv-page-header>`. */
@Component({
  selector: 'iv-page-header-title',
  standalone: true,
  templateUrl: './page-header-title.component.html',
  styleUrl: './page-header-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvPageHeaderTitleComponent extends IvBaseComponent {}
