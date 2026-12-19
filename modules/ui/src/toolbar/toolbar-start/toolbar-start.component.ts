import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Start slot (`iv-toolbar-start`) inside `<iv-toolbar>`. */
@Component({
  selector: 'iv-toolbar-start',
  standalone: true,
  templateUrl: './toolbar-start.component.html',
  styleUrl: './toolbar-start.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvToolbarStartComponent extends IvBaseComponent {}
