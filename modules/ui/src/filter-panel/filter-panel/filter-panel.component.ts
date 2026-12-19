import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvCardComponent } from '../../card';
import { IvBaseComponent } from '../../common';

/**
 * Composable filter container (`iv-filter-panel`).
 * Compose with `<iv-filter-header>`, `<iv-filter-fields>`, and `<iv-filter-actions>`.
 */
@Component({
  selector: 'iv-filter-panel',
  standalone: true,
  imports: [IvCardComponent],
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvFilterPanelComponent extends IvBaseComponent {}
