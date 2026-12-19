import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable badge slot (`iv-tree-item-badge`) inside `<iv-tree-item>`.
 */
@Component({
  selector: 'iv-tree-item-badge',
  standalone: true,
  templateUrl: './tree-item-badge.component.html',
  styleUrl: './tree-item-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-tree-item__badge',
  },
})
export class IvTreeItemBadgeComponent extends IvBaseComponent {}
