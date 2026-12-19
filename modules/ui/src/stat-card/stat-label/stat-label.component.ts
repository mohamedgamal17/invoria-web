import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Label slot (`iv-stat-label`) inside `<iv-stat-card>`. */
@Component({ selector: 'iv-stat-label', standalone: true, templateUrl: './stat-label.component.html', styleUrl: './stat-label.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvStatLabelComponent extends IvBaseComponent {}
