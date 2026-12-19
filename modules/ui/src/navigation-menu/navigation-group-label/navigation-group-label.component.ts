import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable group heading (`iv-navigation-group-label`) inside `<iv-navigation-group>`.
 */
@Component({
  selector: 'iv-navigation-group-label',
  standalone: true,
  templateUrl: './navigation-group-label.component.html',
  styleUrl: './navigation-group-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-menu__group-header',
  },
})
export class IvNavigationGroupLabelComponent extends IvBaseComponent {}
