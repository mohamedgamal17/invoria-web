import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  IV_CARD_COMPONENTS,
  IV_TAG_COMPONENTS,
  IV_TIMELINE_COMPONENTS,
  type IvTagTone,
} from '@invoria/ui';

export type PurchaseOrderStateTimelineRow = {
  fromLabel: string;
  toLabel: string;
  severity:
    | 'success'
    | 'secondary'
    | 'info'
    | 'warn'
    | 'danger'
    | 'contrast'
    | undefined;
  changedAt: string;
  reason?: string | null;
};

@Component({
  selector: 'app-purchase-order-details-history-tab',
  standalone: true,
  imports: [CommonModule, IV_CARD_COMPONENTS, IV_TAG_COMPONENTS, IV_TIMELINE_COMPONENTS],
  templateUrl: './purchase-order-details-history-tab.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseOrderDetailsHistoryTabComponent {
  events = input.required<PurchaseOrderStateTimelineRow[]>();

  protected tagTone(severity: PurchaseOrderStateTimelineRow['severity']): IvTagTone {
    switch (severity) {
      case 'success':
        return 'success';
      case 'info':
        return 'info';
      case 'warn':
        return 'warning';
      case 'danger':
        return 'danger';
      case 'contrast':
        return 'neutral';
      default:
        return 'neutral';
    }
  }
}
