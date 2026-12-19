import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable indicator icon slot (`iv-step-bar-icon`) inside `<iv-step-bar-item>`.
 */
@Component({
  selector: 'iv-step-bar-icon',
  standalone: true,
  templateUrl: './step-bar-icon.component.html',
  styleUrl: './step-bar-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-step-bar__icon-slot',
  },
})
export class IvStepBarIconComponent extends IvBaseComponent {}
