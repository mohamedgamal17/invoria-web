import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable text slot (`iv-label-text`) inside `<iv-label>`.
 */
@Component({
  selector: 'iv-label-text',
  standalone: true,
  templateUrl: './label-text.component.html',
  styleUrl: './label-text.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-label__text',
  },
})
export class IvLabelTextComponent extends IvBaseComponent {}
