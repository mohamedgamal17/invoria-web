import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable icon slot (`iv-navigation-item-icon`) inside `<iv-navigation-item>`.
 */
@Component({
  selector: 'iv-navigation-item-icon',
  standalone: true,
  templateUrl: './navigation-item-icon.component.html',
  styleUrl: './navigation-item-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-item__icon',
  },
})
export class IvNavigationItemIconComponent extends IvBaseComponent {}
