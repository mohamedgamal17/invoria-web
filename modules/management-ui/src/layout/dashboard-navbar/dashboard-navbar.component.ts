import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import {
  LucideAngularModule,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
} from 'lucide-angular';

import { ThemeService } from '@invoria/core';
import { IV_BREADCRUMB_COMPONENTS, IV_BUTTON_COMPONENTS } from '@invoria/ui';
import type { NavbarBreadcrumbItem } from '../navbar-breadcrumb.service';

@Component({
  selector: 'app-dashboard-navbar',
  imports: [LucideAngularModule, IV_BREADCRUMB_COMPONENTS, IV_BUTTON_COMPONENTS],
  templateUrl: './dashboard-navbar.component.html',
  styleUrl: './dashboard-navbar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardNavbarComponent {
  readonly collapsed = input(false);
  readonly loading = input(false);
  readonly breadcrumbs = input<readonly NavbarBreadcrumbItem[]>([]);
  readonly menuClick = output<void>();
  readonly collapseToggle = output<void>();

  protected readonly theme = inject(ThemeService);

  protected readonly menuIcon = Menu;
  protected readonly panelLeftCloseIcon = PanelLeftClose;
  protected readonly panelLeftOpenIcon = PanelLeftOpen;
  protected readonly sunIcon = Sun;
  protected readonly moonIcon = Moon;
}
