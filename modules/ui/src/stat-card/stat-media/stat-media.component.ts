import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Icon/media badge slot (`iv-stat-media`) inside `<iv-stat-card>`. */
@Component({ selector: 'iv-stat-media', standalone: true, templateUrl: './stat-media.component.html', styleUrl: './stat-media.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvStatMediaComponent extends IvBaseComponent {}
