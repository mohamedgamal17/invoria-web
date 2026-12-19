import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Responsive grid of filter inputs (`iv-filter-fields`) inside `<iv-filter-panel>`. */
@Component({ selector: 'iv-filter-fields', standalone: true, templateUrl: './filter-fields.component.html', styleUrl: './filter-fields.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvFilterFieldsComponent extends IvBaseComponent {}
