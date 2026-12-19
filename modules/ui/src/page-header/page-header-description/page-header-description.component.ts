import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Description slot (`iv-page-header-description`) inside `<iv-page-header>`. */
@Component({
  selector: 'iv-page-header-description',
  standalone: true,
  templateUrl: './page-header-description.component.html',
  styleUrl: './page-header-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvPageHeaderDescriptionComponent extends IvBaseComponent {}
