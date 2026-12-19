import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Divider rule (`iv-menu-separator`) inside `<iv-menu>`.
 */
@Component({
  selector: 'iv-menu-separator',
  standalone: true,
  templateUrl: './menu-separator.component.html',
  styleUrl: './menu-separator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvMenuSeparatorComponent {}
