import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable badge slot (`iv-tab-badge`) inside `<iv-tab>`.
 */
@Component({
  selector: 'iv-tab-badge',
  standalone: true,
  templateUrl: './tab-badge.component.html',
  styleUrl: './tab-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-tab__badge',
  },
})
export class IvTabBadgeComponent extends IvBaseComponent {}
