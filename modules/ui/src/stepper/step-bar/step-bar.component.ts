import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { AlertCircle, Check, Circle, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../../common';
import type { IvStepBarClickEvent, IvStepBarItem, IvStepState } from '../stepper.types';

/**
 * Compact horizontal milestone / status step bar (`iv-step-bar`).
 * Renders step states (`complete`, `active`, `pending`, `error`) with optional `pulse`
 * highlight and optional `clickable` step navigation.
 */
@Component({
  selector: 'iv-step-bar',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './step-bar.component.html',
  styleUrl: './step-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvStepBarComponent extends IvBaseComponent {
  steps = input.required<readonly IvStepBarItem[]>();
  activeIndex = input<number>(0);
  pulse = input<boolean>(false);
  caption = input<string>('');
  clickable = input<boolean>(false);

  stepClick = output<IvStepBarClickEvent>();

  protected readonly checkIcon = Check;
  protected readonly errorIcon = AlertCircle;
  protected readonly pendingIcon = Circle;

  protected readonly resolvedSteps = computed(() => {
    const activeIdx = this.activeIndex();
    return this.steps().map((item, index) => {
      let state: IvStepState;
      if (item.state) {
        state = item.state;
      } else if (index < activeIdx) {
        state = 'complete';
      } else if (index === activeIdx) {
        state = 'active';
      } else {
        state = 'pending';
      }
      return { item, state };
    });
  });

  protected readonly stepBarClasses = computed(() => {
    const classes = ['iv-step-bar'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected onStepClick(step: IvStepBarItem, index: number): void {
    if (!this.clickable()) {
      return;
    }
    this.stepClick.emit({ step, index });
  }
}
