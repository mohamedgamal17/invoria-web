import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  BadgeCheck,
  Ban,
  CheckCircle2,
  Clock,
  Hourglass,
  Loader2,
  LucideAngularModule,
  PenLine,
  RefreshCw,
  type LucideIconData,
} from 'lucide-angular';
import { IV_STEPPER_COMPONENTS, type IvStepState } from '@invoria/ui';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import { getOrderStatusUserLabel } from '@invoria/sales/orders/models/order-actions';

type OrderStep = {
  status: OrderStatus | 'allocation';
  label: string;
  icon: LucideIconData;
  state?: IvStepState;
};

@Component({
  selector: 'app-order-progress',
  standalone: true,
  imports: [LucideAngularModule, IV_STEPPER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-progress.component.html',
  host: {
    class: 'block',
  },
})
export class OrderProgressComponent {
  readonly status = input.required<OrderStatus>();
  readonly orderAllocated = input(false);
  readonly showLabel = input(true);
  readonly statusUserLabel = computed(() => getOrderStatusUserLabel(this.status()));

  readonly isAllocating = computed(
    () => this.status() === OrderStatus.Processing && !this.orderAllocated(),
  );

  readonly steps = computed<OrderStep[]>(() => {
    const status = this.status();
    const allocated = this.orderAllocated();
    const showAllocating = status === OrderStatus.Processing && !allocated;

    const lastStep: OrderStep =
      status === OrderStatus.Cancelled
        ? {
            status: OrderStatus.Cancelled,
            label: 'Cancelled',
            icon: Ban,
            state: 'error',
          }
        : { status: OrderStatus.Completed, label: 'Completed', icon: CheckCircle2 };

    const steps: OrderStep[] = [
      { status: OrderStatus.Pending, label: 'Pending', icon: Clock },
      { status: OrderStatus.Processing, label: 'Processing', icon: RefreshCw },
      {
        status: 'allocation',
        label: showAllocating ? 'Allocating' : 'Allocated',
        icon: showAllocating ? Loader2 : BadgeCheck,
      },
      lastStep,
    ];

    if (status === OrderStatus.RevisionPending || status === OrderStatus.Revision) {
      steps.splice(1, 0, {
        status,
        label: 'Revision',
        icon: status === OrderStatus.RevisionPending ? Hourglass : PenLine,
      });
    }

    return steps;
  });

  readonly currentStepIndex = computed(() => {
    const status = this.status();
    const stepList = this.steps();

    if (status === OrderStatus.Processing) {
      const allocationIndex = stepList.findIndex((step) => step.status === 'allocation');
      return allocationIndex >= 0 ? allocationIndex : 0;
    }

    const matchIndex = stepList.findIndex((step) => step.status === status);
    return matchIndex >= 0 ? matchIndex : 0;
  });
}
