import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable loading content slot (`iv-button-loading`) inside `<iv-button>`.
 * Displayed instead of default projected content while `loading` is `true`.
 */
@Component({
  selector: 'iv-button-loading',
  standalone: true,
  templateUrl: './button-loading.component.html',
  styleUrl: './button-loading.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-btn__loading-slot',
  },
})
export class IvButtonLoadingComponent extends IvBaseComponent {}
