import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  BadgeCheck,
  Ban,
  CheckCircle2,
  Clock,
  LucideAngularModule,
  type LucideIconData,
} from 'lucide-angular';
import { IV_STEPPER_COMPONENTS, type IvStepState } from '@invoria/ui';
import {
  ReturnStatus,
  returnStatusUserLabel,
} from '@invoria/sales/returns/models/return-status.enum';

type ReturnStep = {
  label: string;
  icon: LucideIconData;
  state?: IvStepState;
};

@Component({
  selector: 'app-return-progress',
  standalone: true,
  imports: [LucideAngularModule, IV_STEPPER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-progress.component.html',
  host: {
    class: 'block',
  },
})
export class ReturnProgressComponent {
  readonly status = input.required<ReturnStatus>();
  readonly showLabel = input(true);
  readonly returnStatusUserLabel = returnStatusUserLabel;

  readonly steps = computed<ReturnStep[]>(() => {
    const isRejected = this.status() === ReturnStatus.Rejected;

    const terminalStep: ReturnStep = isRejected
      ? { label: 'Rejected', icon: Ban, state: 'error' }
      : { label: 'Completed', icon: CheckCircle2 };

    return [
      { label: 'Pending', icon: Clock },
      { label: 'Approved', icon: BadgeCheck },
      terminalStep,
    ];
  });

  readonly currentStepIndex = computed(() => {
    const status = this.status();

    switch (status) {
      case ReturnStatus.Pending:
        return 0;
      case ReturnStatus.Approved:
        return 1;
      case ReturnStatus.Completed:
      case ReturnStatus.Rejected:
        return 2;
      default:
        return 0;
    }
  });
}
