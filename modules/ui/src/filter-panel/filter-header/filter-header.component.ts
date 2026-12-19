import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Header slot (`iv-filter-header`) inside `<iv-filter-panel>`. */
@Component({ selector: 'iv-filter-header', standalone: true, templateUrl: './filter-header.component.html', styleUrl: './filter-header.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvFilterHeaderComponent extends IvBaseComponent {}
