import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-invoice-header',
  standalone: true,
  imports: [IV_PAGE_HEADER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invoice-header.component.html',
})
export class InvoiceHeaderComponent {}
