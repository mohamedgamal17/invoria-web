import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AlertCircle, Check, LucideAngularModule } from 'lucide-angular';
import { IvBaseInteractiveComponent, type IvIcon } from '../../common';
import { IV_STEPPER_CONTEXT } from '../stepper-context';
import type { IvStepState, IvStepValue } from '../stepper.types';

/**
 * Step header item (`iv-step`) inside `<iv-stepper>`.
 */
@Component({
  selector: 'iv-step',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './step.component.html',
  styleUrl: './step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.iv-step-host--last]': 'isLast()',
    '[class.iv-step-host--vertical]': 'isVertical()',
  },
})
export class IvStepComponent extends IvBaseInteractiveComponent {
  value = input.required<IvStepValue>();
  label = input<string>('');
  description = input<string>('');
  icon = input<IvIcon | null>(null);
  state = input<IvStepState | null>(null);

  private readonly stepperContext = inject(IV_STEPPER_CONTEXT, { optional: true });

  protected readonly checkIcon = Check;
  protected readonly errorIcon = AlertCircle;

  protected readonly resolvedState = computed<IvStepState>(
    () => this.stepperContext?.resolveStepState(this.value(), this.state()) ?? 'pending',
  );

  protected readonly displayNumber = computed(() => {
    const stepIndex = this.stepperContext?.getStepIndex(this.value()) ?? -1;
    return stepIndex >= 0 ? stepIndex + 1 : String(this.value());
  });

  protected readonly isSelectable = computed(
    () => this.stepperContext?.canSelectStep(this.value(), this.isDisabled()) ?? !this.isDisabled(),
  );

  protected readonly isLast = computed(
    () => this.stepperContext?.isLastStep(this.value()) ?? false,
  );

  protected readonly isVertical = computed(
    () => (this.stepperContext?.orientation() ?? 'horizontal') === 'vertical',
  );

  protected readonly stepClasses = computed(() => {
    const classes = ['iv-step', `iv-step--state-${this.resolvedState()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected onStepClick(event: MouseEvent): void {
    this.handleClick(event);
    if (!this.isSelectable()) {
      return;
    }
    this.stepperContext?.selectStep(this.value());
  }
}
