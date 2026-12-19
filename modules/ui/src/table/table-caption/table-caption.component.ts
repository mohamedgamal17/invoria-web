import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Caption / toolbar area (`iv-table-caption`) rendered above `<iv-table>`.
 */
@Component({
  selector: 'iv-table-caption',
  standalone: true,
  templateUrl: './table-caption.component.html',
  styleUrl: './table-caption.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'iv-table-shell__caption' },
})
export class IvTableCaptionComponent extends IvBaseComponent {}
