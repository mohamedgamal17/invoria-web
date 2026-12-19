import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Actions slot (`iv-page-header-actions`) inside `<iv-page-header>`. */
@Component({
  selector: 'iv-page-header-actions',
  standalone: true,
  templateUrl: './page-header-actions.component.html',
  styleUrl: './page-header-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvPageHeaderActionsComponent extends IvBaseComponent {}
