import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** End/actions slot (`iv-toolbar-end`) inside `<iv-toolbar>`. */
@Component({
  selector: 'iv-toolbar-end',
  standalone: true,
  templateUrl: './toolbar-end.component.html',
  styleUrl: './toolbar-end.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvToolbarEndComponent extends IvBaseComponent {}
