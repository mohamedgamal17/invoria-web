import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Header slot (`iv-chart-header`) inside `<iv-chart-card>`. */
@Component({ selector: 'iv-chart-header', standalone: true, templateUrl: './chart-header.component.html', styleUrl: './chart-header.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvChartHeaderComponent extends IvBaseComponent {}
