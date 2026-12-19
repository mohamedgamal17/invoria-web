import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Trend/hint slot (`iv-stat-trend`) inside `<iv-stat-card>`. */
@Component({ selector: 'iv-stat-trend', standalone: true, templateUrl: './stat-trend.component.html', styleUrl: './stat-trend.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvStatTrendComponent extends IvBaseComponent {}
