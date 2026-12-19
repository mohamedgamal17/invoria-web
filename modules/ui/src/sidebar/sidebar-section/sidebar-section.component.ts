import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IvSidebarComponent } from '../sidebar/sidebar.component';

/**
 * Composable sidebar section primitive (`iv-sidebar-section`).
 * Project `<iv-sidebar-section-label>` (auto-hidden when collapsed) and navigation items.
 */
@Component({
  selector: 'iv-sidebar-section',
  standalone: true,
  templateUrl: './sidebar-section.component.html',
  styleUrl: './sidebar-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class IvSidebarSectionComponent extends IvBaseComponent {
  private readonly parentSidebar = inject(IvSidebarComponent, { optional: true });

  readonly isCollapsed = computed<boolean>(() => this.parentSidebar?.isCollapsed() ?? false);

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-sidebar-section-host'];
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
