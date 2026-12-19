import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-divider-label`) inside `<iv-divider>`.
 */
@Component({
  selector: 'iv-divider-label',
  standalone: true,
  templateUrl: './divider-label.component.html',
  styleUrl: './divider-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-divider__label-slot',
  },
})
export class IvDividerLabelComponent extends IvBaseComponent {}
