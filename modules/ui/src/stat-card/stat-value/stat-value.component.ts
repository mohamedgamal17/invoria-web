import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Metric value slot (`iv-stat-value`) inside `<iv-stat-card>`. */
@Component({ selector: 'iv-stat-value', standalone: true, templateUrl: './stat-value.component.html', styleUrl: './stat-value.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvStatValueComponent extends IvBaseComponent {}
