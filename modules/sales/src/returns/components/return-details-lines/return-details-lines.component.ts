import { DecimalPipe, SlicePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Inbox, LucideAngularModule } from 'lucide-angular';

import { IV_CARD_COMPONENTS, IV_EMPTY_STATE_COMPONENTS, IV_TABLE_COMPONENTS } from '@invoria/ui';
import type { ReturnLine } from '@invoria/sales/returns/models/return.entity';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';

@Component({
  selector: 'app-return-details-lines',
  standalone: true,
  imports: [
    DecimalPipe,
    SlicePipe,
    LucideAngularModule,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_TABLE_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-details-lines.component.html',
})
export class ReturnDetailsLinesComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  protected readonly inboxIcon = Inbox;
  readonly returnLines = input.required<ReturnLine[]>();
}
