import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';
/** Actions footer slot (`iv-filter-actions`) inside `<iv-filter-panel>`. */
@Component({ selector: 'iv-filter-actions', standalone: true, templateUrl: './filter-actions.component.html', styleUrl: './filter-actions.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class IvFilterActionsComponent extends IvBaseComponent {}
