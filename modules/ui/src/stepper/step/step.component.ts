import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  inject,
  input,
} from '@angular/core';
import { AlertCircle, Check, LucideAngularModule } from 'lucide-angular';
import { IvBaseInteractiveComponent } from '../../common';
import { IvStepIconComponent } from '../step-icon';
import { IV_STEPPER_CONTEXT } from '../stepper-context';
import type { IvStepState, IvStepValue } from '../stepper.types';

/**
 * Composable step header item (`iv-step`) inside `<iv-stepper>`.
 * Project `<iv-step-icon>`, `<iv-step-label>`, `<iv-step-description>`, or plain text.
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
  state = input<IvStepState | null>(null);

  private readonly stepperContext = inject(IV_STEPPER_CONTEXT, { optional: true });
  private readonly customIconSlot = contentChild(IvStepIconComponent);

  protected readonly checkIcon = Check;
  protected readonly errorIcon = AlertCircle;
  protected readonly hasCustomIcon = computed(() => Boolean(this.customIconSlot()));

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
