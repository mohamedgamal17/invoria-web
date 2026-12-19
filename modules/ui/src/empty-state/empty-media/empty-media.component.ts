import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Leading icon/illustration slot (`iv-empty-media`) inside `<iv-empty-state>`.
 */
@Component({
  selector: 'iv-empty-media',
  standalone: true,
  templateUrl: './empty-media.component.html',
  styleUrl: './empty-media.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvEmptyMediaComponent extends IvBaseComponent {}
