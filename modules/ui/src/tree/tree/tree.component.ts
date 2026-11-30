import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import type { IvListItemVariant } from '../../list/list-item/list-item.types';
import type { IvTreeConnectorAppearance, IvTreeGap } from './tree.types';

/**
 * Custom Invoria tree container (`iv-tree`).
 * Arranges projected `iv-tree-item` children vertically with configurable
 * spacing (`gap`), shared item `variant`, and optional `connectorAppearance`.
 */
@Component({
  selector: 'iv-tree',
  standalone: true,
  templateUrl: './tree.component.html',
  styleUrl: './tree.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTreeComponent extends IvBaseComponent {
  gap = input<IvTreeGap>('sm');
  variant = input<IvListItemVariant | null>(null);
  connectorAppearance = input<IvTreeConnectorAppearance>('none');

  protected readonly treeClasses = computed(() => {
    const connector = this.connectorAppearance();
    const classes = ['iv-tree', `iv-tree--gap-${this.gap()}`];

    if (connector !== 'none') {
      classes.push(`iv-tree--connector-${connector}`);
    }

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
