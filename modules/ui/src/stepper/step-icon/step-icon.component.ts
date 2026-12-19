import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable indicator icon slot (`iv-step-icon`) inside `<iv-step>`.
 */
@Component({
  selector: 'iv-step-icon',
  standalone: true,
  templateUrl: './step-icon.component.html',
  styleUrl: './step-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-step__icon-slot',
  },
})
export class IvStepIconComponent extends IvBaseComponent {}
