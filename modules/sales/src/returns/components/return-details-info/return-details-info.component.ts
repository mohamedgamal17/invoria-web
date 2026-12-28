import { DatePipe, SlicePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import {
  IV_CARD_COMPONENTS,
  IV_STAT_CARD_COMPONENTS,
  IV_TAG_COMPONENTS,
  type IvTagTone,
} from '@invoria/ui';
import type { Return } from '@invoria/sales/returns/models/return.entity';
import { returnTypeLabel } from '@invoria/sales/returns/models/return-type.enum';
import {
  ReturnStatus,
  returnStatusSeverity,
  returnStatusUserLabel,
} from '@invoria/sales/returns/models/return-status.enum';

@Component({
  selector: 'app-return-details-info',
  standalone: true,
  imports: [DatePipe, SlicePipe, IV_CARD_COMPONENTS, IV_STAT_CARD_COMPONENTS, IV_TAG_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-details-info.component.html',
})
export class ReturnDetailsInfoComponent {
  readonly return = input.required<Return>();

  protected readonly returnTypeLabel = returnTypeLabel;
  protected readonly returnStatusUserLabel = returnStatusUserLabel;

  protected returnStatusTone(status: ReturnStatus): IvTagTone {
    const severity = returnStatusSeverity(status);
    if (severity === 'warn') {
      return 'warning';
    }
    if (severity === 'success' || severity === 'info' || severity === 'danger') {
      return severity;
    }
    return 'neutral';
  }
}
