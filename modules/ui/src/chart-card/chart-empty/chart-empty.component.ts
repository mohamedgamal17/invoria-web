import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Empty-state slot (`iv-chart-empty`) displayed when `[options]` is null. */
@Component({ selector: 'iv-chart-empty', standalone: true, templateUrl: './chart-empty.component.html', styleUrl: './chart-empty.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvChartEmptyComponent extends IvBaseComponent {}
