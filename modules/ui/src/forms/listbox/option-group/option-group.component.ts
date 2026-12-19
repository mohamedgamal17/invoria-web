import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Semantic group container (`iv-option-group`) for grouping `<iv-option>` items.
 */
@Component({
  selector: 'iv-option-group',
  standalone: true,
  templateUrl: './option-group.component.html',
  styleUrl: './option-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvOptionGroupComponent extends IvBaseComponent {}
