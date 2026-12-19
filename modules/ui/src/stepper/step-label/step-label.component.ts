import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-step-label`) inside `<iv-step>`.
 */
@Component({
  selector: 'iv-step-label',
  standalone: true,
  templateUrl: './step-label.component.html',
  styleUrl: './step-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-step__label-slot',
  },
})
export class IvStepLabelComponent extends IvBaseComponent {}
