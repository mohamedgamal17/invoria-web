import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-tab-label`) inside `<iv-tab>`.
 */
@Component({
  selector: 'iv-tab-label',
  standalone: true,
  templateUrl: './tab-label.component.html',
  styleUrl: './tab-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-tab__label-slot',
  },
})
export class IvTabLabelComponent extends IvBaseComponent {}
