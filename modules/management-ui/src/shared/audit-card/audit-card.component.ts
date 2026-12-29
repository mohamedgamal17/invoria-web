import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CalendarPlus, Clock, History, LucideAngularModule } from 'lucide-angular';
import { IV_CARD_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-audit-card',
  standalone: true,
  imports: [DatePipe, LucideAngularModule, IV_CARD_COMPONENTS],
  templateUrl: './audit-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditCardComponent {
  readonly eyebrow = input<string>('Audit');
  readonly title = input<string>('Lifecycle Information');
  readonly createdAt = input<string | null | undefined>(null);
  readonly lastModifiedAt = input<string | null | undefined>(null);

  protected readonly historyIcon = History;
  protected readonly createdIcon = CalendarPlus;
  protected readonly modifiedIcon = Clock;
}
