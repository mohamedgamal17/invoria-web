import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Actions slot (`iv-chart-actions`) inside `<iv-chart-header>`. */
@Component({ selector: 'iv-chart-actions', standalone: true, templateUrl: './chart-actions.component.html', styleUrl: './chart-actions.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvChartActionsComponent extends IvBaseComponent {}
