import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable description slot (`iv-step-description`) inside `<iv-step>`.
 */
@Component({
  selector: 'iv-step-description',
  standalone: true,
  templateUrl: './step-description.component.html',
  styleUrl: './step-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-step__description',
  },
})
export class IvStepDescriptionComponent extends IvBaseComponent {}
