import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_PROGRESS_BAR_CONTEXT, type IvProgressBarContext } from '../progress-bar-context';
import type { IvProgressBarSize, IvProgressBarTone } from '../progress-bar.types';

/**
 * Composable determinate & indeterminate progress bar primitive (`iv-progress-bar`).
 * Project `<iv-progress-bar-value>` or custom content to display progress text.
 */
@Component({
  selector: 'iv-progress-bar',
  standalone: true,
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: IV_PROGRESS_BAR_CONTEXT,
      useFactory: (component: IvProgressBarComponent): IvProgressBarContext => component.context,
      deps: [IvProgressBarComponent],
    },
  ],
})
export class IvProgressBarComponent extends IvBaseComponent {
  value = input<number>(0);
  max = input<number>(100);
  tone = input<IvProgressBarTone>('primary');
  size = input<IvProgressBarSize>('sm');
  indeterminate = input<boolean>(false);

  protected readonly normalizedMax = computed(() => {
    const rawMax = this.max();
    return Number.isFinite(rawMax) && rawMax > 0 ? rawMax : 100;
  });

  protected readonly clampedValue = computed(() => {
    const rawValue = this.value();
    if (!Number.isFinite(rawValue)) {
      return 0;
    }
    return Math.min(Math.max(rawValue, 0), this.normalizedMax());
  });

  protected readonly percentage = computed(
    () => (this.clampedValue() / this.normalizedMax()) * 100,
  );

  protected readonly roundedPercentage = computed(() => Math.round(this.percentage()));

  readonly context: IvProgressBarContext = {
    value: this.clampedValue,
    max: this.normalizedMax,
    percentage: this.percentage,
    roundedPercentage: this.roundedPercentage,
    indeterminate: this.indeterminate,
  };

  protected readonly progressClasses = computed(() => {
    const classes = [
      'iv-progress',
      `iv-progress--${this.size()}`,
      `iv-progress--tone-${this.tone()}`,
    ];

    if (this.indeterminate()) {
      classes.push('iv-progress--indeterminate');
    }

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
