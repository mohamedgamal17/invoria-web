import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-list-item-label`) inside `<iv-list-item>`.
 */
@Component({
  selector: 'iv-list-item-label',
  standalone: true,
  templateUrl: './list-item-label.component.html',
  styleUrl: './list-item-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-list-item__label',
  },
})
export class IvListItemLabelComponent extends IvBaseComponent {}
