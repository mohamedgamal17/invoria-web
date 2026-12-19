import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_PROGRESS_BAR_CONTEXT } from '../progress-bar-context';

/**
 * Composable value/label slot (`iv-progress-bar-value`) inside `<iv-progress-bar>`.
 */
@Component({
  selector: 'iv-progress-bar-value',
  standalone: true,
  templateUrl: './progress-bar-value.component.html',
  styleUrl: './progress-bar-value.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-progress__value',
  },
})
export class IvProgressBarValueComponent extends IvBaseComponent {
  readonly progressContext = inject(IV_PROGRESS_BAR_CONTEXT, { optional: true });
}
