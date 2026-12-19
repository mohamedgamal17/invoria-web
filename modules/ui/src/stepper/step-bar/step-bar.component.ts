import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
  output,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_STEP_BAR_CONTEXT, type IvStepBarContext } from '../step-bar-context';
import { IvStepBarItemComponent } from '../step-bar-item';
import type { IvStepState } from '../stepper.types';

/**
 * Composable horizontal milestone / status step bar (`iv-step-bar`).
 * Project `<iv-step-bar-item>` children and optional `<iv-step-bar-caption>`.
 */
@Component({
  selector: 'iv-step-bar',
  standalone: true,
  templateUrl: './step-bar.component.html',
  styleUrl: './step-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: IV_STEP_BAR_CONTEXT,
      useFactory: (component: IvStepBarComponent): IvStepBarContext => component.context,
      deps: [IvStepBarComponent],
    },
  ],
})
export class IvStepBarComponent extends IvBaseComponent {
  activeIndex = input<number>(0);
  pulse = input<boolean>(false);
  clickable = input<boolean>(false);

  stepClick = output<{ index: number }>();

  private readonly stepItems = contentChildren(IvStepBarItemComponent);

  readonly context: IvStepBarContext = {
    activeIndex: this.activeIndex,
    pulse: this.pulse,
    clickable: this.clickable,
    getItemIndex: (item: unknown) => this.stepItems().indexOf(item as IvStepBarItemComponent),
    isLastItem: (item: unknown) => {
      const items = this.stepItems();
      return items.length > 0 && items[items.length - 1] === item;
    },
    resolveState: (item: unknown, explicitState: IvStepState | null) => {
      if (explicitState) {
        return explicitState;
      }
      const index = this.stepItems().indexOf(item as IvStepBarItemComponent);
      const activeIdx = this.activeIndex();
      if (index < activeIdx) {
        return 'complete';
      }
      if (index === activeIdx) {
        return 'active';
      }
      return 'pending';
    },
    notifyClick: (index: number) => this.stepClick.emit({ index }),
  };

  protected readonly stepBarClasses = computed(() => {
    const classes = ['iv-step-bar'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
