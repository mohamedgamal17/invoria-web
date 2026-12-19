import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Footer slot (`iv-stat-footer`) inside `<iv-stat-card>`. */
@Component({ selector: 'iv-stat-footer', standalone: true, templateUrl: './stat-footer.component.html', styleUrl: './stat-footer.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvStatFooterComponent extends IvBaseComponent {}
