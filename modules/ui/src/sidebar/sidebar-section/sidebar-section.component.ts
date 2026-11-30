import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IvSidebarComponent } from '../sidebar/sidebar.component';

/**
 * Custom Invoria sidebar section primitive (`iv-sidebar-section`).
 * Groups navigation items (`iv-list` or `iv-tree`) under an optional uppercase label
 * that automatically hides when the parent `iv-sidebar` is collapsed.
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

  label = input<string>('');

  protected readonly isCollapsed = computed<boolean>(
    () => this.parentSidebar?.isCollapsed() ?? false,
  );

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-sidebar-section-host'];
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
