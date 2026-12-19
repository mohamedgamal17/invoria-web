import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable icon slot (`iv-tree-item-icon`) inside `<iv-tree-item>`.
 */
@Component({
  selector: 'iv-tree-item-icon',
  standalone: true,
  templateUrl: './tree-item-icon.component.html',
  styleUrl: './tree-item-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-tree-item__icon',
  },
})
export class IvTreeItemIconComponent extends IvBaseComponent {}
