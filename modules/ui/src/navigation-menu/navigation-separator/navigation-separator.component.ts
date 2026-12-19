import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable separator (`iv-navigation-separator`) inside `<iv-navigation-menu>`.
 */
@Component({
  selector: 'iv-navigation-separator',
  standalone: true,
  templateUrl: './navigation-separator.component.html',
  styleUrl: './navigation-separator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-menu__separator',
    role: 'separator',
  },
})
export class IvNavigationSeparatorComponent extends IvBaseComponent {}
