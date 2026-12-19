import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/** Eyebrow slot (`iv-page-header-eyebrow`) inside `<iv-page-header>`. */
@Component({
  selector: 'iv-page-header-eyebrow',
  standalone: true,
  templateUrl: './page-header-eyebrow.component.html',
  styleUrl: './page-header-eyebrow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvPageHeaderEyebrowComponent extends IvBaseComponent {}
