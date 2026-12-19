import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-step-bar-label`) inside `<iv-step-bar-item>`.
 */
@Component({
  selector: 'iv-step-bar-label',
  standalone: true,
  templateUrl: './step-bar-label.component.html',
  styleUrl: './step-bar-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-step-bar__label',
  },
})
export class IvStepBarLabelComponent extends IvBaseComponent {}
