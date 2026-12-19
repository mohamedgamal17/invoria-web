import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable mobile trigger slot (`iv-navigation-mobile-trigger`) inside `<iv-navigation-menu>`.
 */
@Component({
  selector: 'iv-navigation-mobile-trigger',
  standalone: true,
  templateUrl: './navigation-mobile-trigger.component.html',
  styleUrl: './navigation-mobile-trigger.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-menu__mobile-trigger-slot',
  },
})
export class IvNavigationMobileTriggerComponent extends IvBaseComponent {}
