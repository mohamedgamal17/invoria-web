import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { IvBaseInteractiveComponent, type IvSize } from '../../../common';
import { IV_SELECT_BUTTON_CONTEXT } from '../select-button-context';
import type { IvSelectButtonVariant } from '../select-button.types';

/**
 * Composable option item (`iv-select-button-item`) used inside `<iv-select-button>`.
 * Compose with `<iv-select-button-icon>`, `<iv-select-button-label>`, and
 * `<iv-select-button-badge>`, or project text directly.
 */
@Component({
  selector: 'iv-select-button-item',
  standalone: true,
  templateUrl: './select-button-item.component.html',
  styleUrls: ['../select-button/select-button.tokens.scss', './select-button-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select-button-item-host',
    '[attr.data-iv-variant]': 'effectiveVariant()',
    '[attr.data-iv-selected]': 'isSelected() ? "true" : null',
    '[attr.data-iv-disabled]': 'effectiveDisabled() ? "true" : null',
    '[attr.data-iv-full-width]': 'isFullWidth() ? "true" : null',
    '[attr.data-iv-wrap]': 'isWrap() ? "true" : null',
  },
})
export class IvSelectButtonItemComponent<TValue = unknown>
  extends IvBaseInteractiveComponent
  implements OnInit, OnDestroy
{
  private readonly groupContext = inject(IV_SELECT_BUTTON_CONTEXT, { optional: true });
  private readonly buttonEl = viewChild<ElementRef<HTMLButtonElement>>('buttonRef');

  value = input.required<TValue>();
  size = input<IvSize | null>(null);

  protected readonly effectiveSize = computed<IvSize>(
    () => this.size() ?? this.groupContext?.size() ?? 'sm',
  );

  protected readonly effectiveVariant = computed<IvSelectButtonVariant>(
    () => this.groupContext?.variant() ?? 'segmented',
  );

  readonly effectiveDisabled = computed<boolean>(
    () => this.isDisabled() || (this.groupContext?.disabled() ?? false),
  );

  protected readonly isMultiple = computed<boolean>(() => this.groupContext?.multiple() ?? false);

  protected readonly isFullWidth = computed<boolean>(() => this.groupContext?.fullWidth() ?? false);
  protected readonly isWrap = computed<boolean>(() => this.groupContext?.wrap() ?? false);

  protected readonly isSelected = computed<boolean>(
    () => this.groupContext?.isSelected(this.value()) ?? false,
  );

  protected readonly tabIndexValue = computed<number>(() => {
    if (this.effectiveDisabled()) {
      return -1;
    }
    return this.groupContext?.isTabStop(this) ? 0 : -1;
  });

  protected readonly itemClasses = computed(() => {
    const classes = [
      'iv-select-button-item',
      `iv-select-button-item--${this.effectiveVariant()}`,
      `iv-select-button-item--${this.effectiveSize()}`,
    ];

    if (this.isSelected()) {
      classes.push('iv-select-button-item--selected');
    }
    if (this.effectiveDisabled()) {
      classes.push('iv-select-button-item--disabled');
    }
    if (this.isFullWidth()) {
      classes.push('iv-select-button-item--full-width');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  ngOnInit(): void {
    this.groupContext?.registerItem(this);
  }

  ngOnDestroy(): void {
    this.groupContext?.unregisterItem(this);
  }

  focusButton(): void {
    this.buttonEl()?.nativeElement.focus();
  }

  protected onButtonClick(event: MouseEvent): void {
    if (this.effectiveDisabled()) {
      return;
    }
    this.groupContext?.selectItem(this.value());
    this.click.emit(event);
  }

  protected onButtonKeydown(event: KeyboardEvent): void {
    this.groupContext?.handleItemKeydown(event, this);
    this.handleKeydown(event);
  }

  protected override handleBlur(event: FocusEvent): void {
    this.groupContext?.markTouched();
    super.handleBlur(event);
  }
}
