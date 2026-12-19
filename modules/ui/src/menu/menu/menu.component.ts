import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  output,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { IvBaseOverlayComponent } from '../../common';
import {
  IvOverlayComponent,
  type IvOverlayAnchor,
  type IvOverlayAnchoredPlacement,
  type IvOverlayCloseReason,
  type IvOverlayOffset,
} from '../../overlay';
import { IV_MENU_CONTEXT, type IvMenuContext } from '../menu-context';

/**
 * Composable anchored menu primitive (`iv-menu`).
 * Compose with `<iv-menu-item>`, `<iv-menu-group>`, `<iv-menu-label>`, and `<iv-menu-separator>`.
 */
@Component({
  selector: 'iv-menu',
  standalone: true,
  imports: [IvOverlayComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: IV_MENU_CONTEXT,
      useFactory: (component: IvMenuComponent): IvMenuContext => component.context,
      deps: [IvMenuComponent],
    },
  ],
})
export class IvMenuComponent extends IvBaseOverlayComponent<IvOverlayCloseReason> {
  open = model<boolean>(false);
  anchor = input<IvOverlayAnchor | null | undefined>(null);
  placement = input<IvOverlayAnchoredPlacement>('bottom-start');
  offset = input<IvOverlayOffset>(6);
  matchAnchorWidth = input<boolean>(false);
  closeOnSelect = input<boolean>(true);
  override ariaLabel = input<string>('Menu');

  itemSelect = output<{ item: unknown; originalEvent: MouseEvent }>();

  private readonly overlayRef = viewChild.required<IvOverlayComponent>('overlayRef');

  readonly context: IvMenuContext = {
    closeOnSelect: this.closeOnSelect,
    notifyItemSelected: (item: unknown, originalEvent: MouseEvent) => {
      this.itemSelect.emit({ item, originalEvent });
    },
    closeMenu: () => this.hide(),
  };

  protected readonly computedPanelClass = computed(() => {
    const classes = ['iv-menu-panel'];
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  show(targetAnchor?: IvOverlayAnchor): void {
    this.overlayRef().show(targetAnchor);
  }

  hide(): void {
    this.overlayRef().hide();
  }

  toggle(targetAnchor?: IvOverlayAnchor): void {
    this.overlayRef().toggle(targetAnchor);
  }
}
