import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable section heading (`iv-sidebar-section-label`) inside `<iv-sidebar-section>`.
 */
@Component({
  selector: 'iv-sidebar-section-label',
  standalone: true,
  templateUrl: './sidebar-section-label.component.html',
  styleUrl: './sidebar-section-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-sidebar-section__label',
  },
})
export class IvSidebarSectionLabelComponent extends IvBaseComponent {}
