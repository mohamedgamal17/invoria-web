import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Check, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../../../common';
import { IV_LISTBOX_CONTEXT, type IvListboxOptionRef } from '../listbox-context';

let nextOptionId = 0;

/**
 * Composable option item (`iv-option`) used inside `iv-listbox`, `iv-select`,
 * and `iv-autocomplete`. Supports plain text or `IV_ITEM_COMPONENTS` projection.
 */
@Component({
  selector: 'iv-option',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './option.component.html',
  styleUrl: './option.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'none',
    '[attr.hidden]': 'isVisible() ? null : ""',
  },
})
export class IvOptionComponent<TValue = unknown> extends IvBaseComponent {
  private readonly listboxContext = inject(IV_LISTBOX_CONTEXT, { optional: true });
  private readonly labelHost = viewChild<ElementRef<HTMLElement>>('labelHost');
  private readonly fallbackId = `iv-option-${++nextOptionId}`;

  value = input.required<TValue>();
  disabled = input<boolean>(false);

  protected readonly checkIcon = Check;
  protected readonly isVisible = signal<boolean>(true);

  readonly resolvedId = computed(() => this.domId() || this.fallbackId);

  get id(): string {
    return this.resolvedId();
  }

  get resolvedLabel(): string {
    return this.labelHost()?.nativeElement.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }

  get optionRef(): IvListboxOptionRef<TValue> {
    return {
      id: this.resolvedId(),
      value: this.value(),
      label: this.resolvedLabel,
      disabled: this.disabled(),
      setVisible: (visible: boolean) => this.setVisible(visible),
    };
  }

  protected readonly isMultiple = computed(() => this.listboxContext?.multiple() ?? false);

  protected readonly isSelected = computed(
    () => this.listboxContext?.isSelected(this.value()) ?? false,
  );

  protected readonly isActive = computed(
    () => this.listboxContext?.activeOptionId() === this.resolvedId(),
  );

  protected readonly optionClasses = computed(() => {
    const classes = ['iv-option'];
    if (this.isSelected()) {
      classes.push('iv-option--selected');
    }
    if (this.isActive()) {
      classes.push('iv-option--active');
    }
    if (this.disabled()) {
      classes.push('iv-option--disabled');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  setVisible(visible: boolean): void {
    this.isVisible.set(visible);
  }

  protected onOptionClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.disabled()) {
      return;
    }
    this.listboxContext?.selectOption(this.optionRef, event);
  }

  protected onMouseEnter(): void {
    if (!this.disabled()) {
      this.listboxContext?.highlightOption(this.resolvedId());
    }
  }
}
