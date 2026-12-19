import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Section label (`iv-menu-label`) inside `<iv-menu-group>`.
 */
@Component({
  selector: 'iv-menu-label',
  standalone: true,
  templateUrl: './menu-label.component.html',
  styleUrl: './menu-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-menu-group-header',
  },
})
export class IvMenuLabelComponent extends IvBaseComponent {}
