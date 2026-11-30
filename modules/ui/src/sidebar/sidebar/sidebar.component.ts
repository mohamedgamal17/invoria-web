import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  model,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_SIDEBAR_CONTEXT, type IvSidebarContext } from './sidebar-context';
import type { IvSidebarAppearance, IvSidebarMode, IvSidebarPosition } from './sidebar.types';

const TABLET_AUTO_COLLAPSE_QUERY = '(max-width: 1024px) and (min-width: 769px)';

/**
 * Custom Invoria sidebar container (`iv-sidebar`).
 * Supports `expanded`, `collapsed`, `overlay`, and responsive `auto` modes,
 * `default` / `inset` / `floating` / `transparent` appearances, header/footer slots,
 * and seamless integration with `iv-list`, `iv-tree`, and `iv-sidebar-section`.
 */
@Component({
  selector: 'iv-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: IV_SIDEBAR_CONTEXT,
      useFactory: (): IvSidebarContext => {
        const sidebar = inject(IvSidebarComponent);
        return {
          isCollapsed: sidebar.isCollapsed,
          position: sidebar.position,
        };
      },
    },
  ],
  host: {
    '[class]': 'hostClasses()',
    '[style.--iv-sidebar-width]': 'width()',
    '[style.--iv-sidebar-collapsed-width]': 'collapsedWidth()',
  },
})
export class IvSidebarComponent extends IvBaseComponent {
  private readonly destroyRef = inject(DestroyRef);

  mode = input<IvSidebarMode>('auto');
  appearance = input<IvSidebarAppearance>('default');
  position = input<IvSidebarPosition>('start');
  collapsed = model<boolean>(false);
  width = input<string>('260px');
  collapsedWidth = input<string>('64px');
  override ariaLabel = input<string>('Sidebar navigation');

  collapsedChange = output<boolean>();

  private readonly isTabletAutoCollapsed = signal<boolean>(false);

  readonly isCollapsed = computed<boolean>(
    () =>
      this.mode() === 'collapsed' ||
      this.collapsed() ||
      (this.mode() === 'auto' && this.isTabletAutoCollapsed()),
  );

  constructor() {
    super();
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const mediaQuery = window.matchMedia(TABLET_AUTO_COLLAPSE_QUERY);
      this.isTabletAutoCollapsed.set(mediaQuery.matches);

      const handleMediaChange = (event: MediaQueryListEvent): void => {
        this.isTabletAutoCollapsed.set(event.matches);
      };

      mediaQuery.addEventListener('change', handleMediaChange);
      this.destroyRef.onDestroy(() => {
        mediaQuery.removeEventListener('change', handleMediaChange);
      });
    }
  }

  protected readonly hostClasses = computed(() => {
    const classes = [
      'iv-sidebar',
      `iv-sidebar--${this.mode()}`,
      `iv-sidebar--${this.appearance()}`,
      `iv-sidebar--${this.position()}`,
    ];

    if (this.isCollapsed()) {
      classes.push('iv-sidebar--collapsed');
    }

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  toggleCollapsed(): void {
    const nextCollapsed = !this.collapsed();
    this.collapsed.set(nextCollapsed);
    this.collapsedChange.emit(nextCollapsed);
  }

  protected onBackdropClick(): void {
    if (!this.collapsed()) {
      this.collapsed.set(true);
      this.collapsedChange.emit(true);
    }
  }
}
