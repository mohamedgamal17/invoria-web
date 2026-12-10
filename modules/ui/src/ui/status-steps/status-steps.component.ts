import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Check, Circle, LucideAngularModule } from 'lucide-angular';
import { type CompositeIconInput, resolveLucideIcon } from '../_shared/icon-resolver';

export interface StatusStep {
  label: string;
  icon: CompositeIconInput;
  severity?: 'danger';
}

/**
 * Horizontal progress steps (order / return timelines). Step state is derived
 * by the owner; this component only renders `activeIndex` and the caption.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-status-steps',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './status-steps.component.html',
  host: {
    class: 'block',
  },
})
export class StatusStepsComponent {
  steps = input.required<StatusStep[]>();
  activeIndex = input.required<number>();
  caption = input('');
  /** Pulses the active step (used while a step is still in progress). */
  pulse = input(false);

  protected readonly checkIcon = Check;

  protected readonly resolvedSteps = computed(() =>
    this.steps().map((step) => ({
      ...step,
      resolvedIcon: resolveLucideIcon(step.icon, Circle),
    })),
  );
}
