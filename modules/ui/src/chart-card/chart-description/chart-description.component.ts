import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Description slot (`iv-chart-description`) inside `<iv-chart-header>`. */
@Component({ selector: 'iv-chart-description', standalone: true, templateUrl: './chart-description.component.html', styleUrl: './chart-description.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvChartDescriptionComponent extends IvBaseComponent {}
