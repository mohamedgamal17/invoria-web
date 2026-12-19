import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-button-label`) inside `<iv-button>`.
 */
@Component({
  selector: 'iv-button-label',
  standalone: true,
  templateUrl: './button-label.component.html',
  styleUrl: './button-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-btn__label',
  },
})
export class IvButtonLabelComponent extends IvBaseComponent {}
