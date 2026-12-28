import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import {
  ChevronDown,
  LogOut,
  LucideAngularModule,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sun,
  User,
} from 'lucide-angular';

import { ThemeService } from '@invoria/core';
import { IV_BUTTON_COMPONENTS, IV_ITEM_COMPONENTS, IV_MENU_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-dashboard-navbar',
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_ITEM_COMPONENTS, IV_MENU_COMPONENTS],
  templateUrl: './dashboard-navbar.component.html',
  styleUrl: './dashboard-navbar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardNavbarComponent {
  readonly collapsed = input(false);
  readonly menuClick = output<void>();
  readonly collapseToggle = output<void>();

  protected readonly theme = inject(ThemeService);

  protected readonly isUserMenuVisible = signal(false);

  protected readonly user = {
    name: 'Mohamed Gamal',
    email: 'mohamed@invoria.com',
    initials: 'MG',
  };

  protected readonly menuIcon = Menu;
  protected readonly panelLeftCloseIcon = PanelLeftClose;
  protected readonly panelLeftOpenIcon = PanelLeftOpen;
  protected readonly sunIcon = Sun;
  protected readonly moonIcon = Moon;
  protected readonly chevronDownIcon = ChevronDown;
  protected readonly userIcon = User;
  protected readonly settingsIcon = Settings;
  protected readonly logOutIcon = LogOut;
}
