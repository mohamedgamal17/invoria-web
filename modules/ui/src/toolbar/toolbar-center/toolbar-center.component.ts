import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Center slot (`iv-toolbar-center`) inside `<iv-toolbar>`. */
@Component({
  selector: 'iv-toolbar-center',
  standalone: true,
  templateUrl: './toolbar-center.component.html',
  styleUrl: './toolbar-center.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvToolbarCenterComponent extends IvBaseComponent {}
