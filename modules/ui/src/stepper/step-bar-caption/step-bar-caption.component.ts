import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable caption slot (`iv-step-bar-caption`) inside `<iv-step-bar>`.
 */
@Component({
  selector: 'iv-step-bar-caption',
  standalone: true,
  templateUrl: './step-bar-caption.component.html',
  styleUrl: './step-bar-caption.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-step-bar__caption',
  },
})
export class IvStepBarCaptionComponent extends IvBaseComponent {}
