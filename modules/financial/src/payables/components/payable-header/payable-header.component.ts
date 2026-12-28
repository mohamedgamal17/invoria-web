import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IV_PAGE_HEADER_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-payable-header',
  standalone: true,
  imports: [IV_PAGE_HEADER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './payable-header.component.html',
})
export class PayableHeaderComponent {}
