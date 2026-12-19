import { ChangeDetectionStrategy, Component, computed, contentChild, inject, input } from '@angular/core';
import { AlertCircle, Check, Circle, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../../common';
import { IV_STEP_BAR_CONTEXT } from '../step-bar-context';
import { IvStepBarIconComponent } from '../step-bar-icon';
import type { IvStepState } from '../stepper.types';

/**
 * Composable milestone item (`iv-step-bar-item`) inside `<iv-step-bar>`.
 */
@Component({
  selector: 'iv-step-bar-item',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './step-bar-item.component.html',
  styleUrl: './step-bar-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvStepBarItemComponent extends IvBaseComponent {
  state = input<IvStepState | null>(null);

  private readonly stepBarContext = inject(IV_STEP_BAR_CONTEXT, { optional: true });
  private readonly customIconSlot = contentChild(IvStepBarIconComponent);

  protected readonly checkIcon = Check;
  protected readonly errorIcon = AlertCircle;
  protected readonly pendingIcon = Circle;

  protected readonly hasCustomIcon = computed(() => Boolean(this.customIconSlot()));
  protected readonly itemIndex = computed(() => this.stepBarContext?.getItemIndex(this) ?? -1);
  protected readonly isLast = computed(() => this.stepBarContext?.isLastItem(this) ?? false);
  protected readonly pulse = computed(() => this.stepBarContext?.pulse() ?? false);
  protected readonly clickable = computed(() => this.stepBarContext?.clickable() ?? false);
  protected readonly resolvedState = computed<IvStepState>(
    () => this.stepBarContext?.resolveState(this, this.state()) ?? this.state() ?? 'pending',
  );

  protected onClick(): void {
    if (!this.clickable()) {
      return;
    }
    const index = this.itemIndex();
    if (index >= 0) {
      this.stepBarContext?.notifyClick(index);
    }
  }
}
