import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_MENU_GROUP_CONTEXT, type IvMenuGroupContext } from '../menu-context';

/**
 * Semantic menu group (`iv-menu-group`) inside `<iv-menu>`.
 */
@Component({
  selector: 'iv-menu-group',
  standalone: true,
  templateUrl: './menu-group.component.html',
  styleUrl: './menu-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: IV_MENU_GROUP_CONTEXT,
      useFactory: (component: IvMenuGroupComponent): IvMenuGroupContext => ({
        disabled: component.disabled,
      }),
      deps: [IvMenuGroupComponent],
    },
  ],
})
export class IvMenuGroupComponent extends IvBaseComponent {
  disabled = input<boolean>(false);
}
