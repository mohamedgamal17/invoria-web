import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  inject,
  input,
  TemplateRef,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_STEPPER_CONTEXT } from '../stepper-context';
import type { IvStepPanelTemplateContext, IvStepValue } from '../stepper.types';

/**
 * Step content panel (`iv-step-panel`) rendered when `value` matches the active step.
 * Supports `<ng-template #content let-activateStep="activateStep">` or direct `<ng-content />`.
 */
@Component({
  selector: 'iv-step-panel',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './step-panel.component.html',
  styleUrl: './step-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvStepPanelComponent extends IvBaseComponent {
  value = input.required<IvStepValue>();
  contentTemplate = input<TemplateRef<IvStepPanelTemplateContext> | null>(null);

  private readonly projectedContentTemplate = contentChild<
    TemplateRef<IvStepPanelTemplateContext>
  >('content');
  private readonly stepperContext = inject(IV_STEPPER_CONTEXT, { optional: true });

  protected readonly effectiveContentTemplate = computed(
    () => this.contentTemplate() ?? this.projectedContentTemplate() ?? null,
  );

  protected readonly isActive = computed(() =>
    Object.is(this.stepperContext?.activeStep() ?? null, this.value()),
  );

  protected readonly activateStepFn = (nextStep: IvStepValue): void => {
    this.stepperContext?.selectStep(nextStep);
  };

  protected readonly panelClasses = computed(() => {
    const classes = ['iv-step-panel'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
