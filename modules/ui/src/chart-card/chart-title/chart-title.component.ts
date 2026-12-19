import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Title slot (`iv-chart-title`) inside `<iv-chart-header>`. */
@Component({ selector: 'iv-chart-title', standalone: true, templateUrl: './chart-title.component.html', styleUrl: './chart-title.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvChartTitleComponent extends IvBaseComponent {}
