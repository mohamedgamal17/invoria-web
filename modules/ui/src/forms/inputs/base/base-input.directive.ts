import { computed, Directive, input } from '@angular/core';
import { IvBaseFormControl, type IvInputIconPosition } from '../../../common';

/**
 * Abstract base directive for `@invoria/ui` input primitives (`iv-text-input`, `iv-number-input`).
 * Extends `IvBaseFormControl` with text/number input adornments (`prefix`, `suffix`, `loadingPos`)
 * and native HTML form attributes (`name`, `autocomplete`).
 */
@Directive()
export abstract class IvBaseInputDirective<TValue> extends IvBaseFormControl<TValue> {
  loadingPos = input<IvInputIconPosition>('end');
  prefix = input<string>('');
  suffix = input<string>('');
  name = input<string | null>(null);
  autocomplete = input<string | null>(null);

  protected readonly showStartSpinner = computed(
    () => this.loading() && this.loadingPos() === 'start',
  );

  protected readonly showEndSpinner = computed(() => this.loading() && this.loadingPos() === 'end');

  protected readonly showStartIcon = computed(
    () => this.icon() !== null && this.iconPos() === 'start',
  );

  protected readonly showEndIcon = computed(() => this.icon() !== null && this.iconPos() === 'end');

  protected readonly containerClasses = computed(() => {
    const classes = ['iv-input', `iv-input--${this.size()}`];

    if (this.valid() === true) {
      classes.push('iv-input--valid');
    } else if (this.valid() === false) {
      classes.push('iv-input--invalid');
    }
    if (this.readonly()) {
      classes.push('iv-input--readonly');
    }
    if (this.isDisabled()) {
      classes.push('iv-input--disabled');
    }
    if (this.loading()) {
      classes.push('iv-input--loading');
    }

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected abstract hasValue(): boolean;

  protected override isFilled(): boolean {
    return this.hasValue();
  }

  protected onClearClick(): void {
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }
    this.emitValueChange(this.emptyValue());
    this.onTouchedCallback();
    this.cleared.emit();
  }
}
