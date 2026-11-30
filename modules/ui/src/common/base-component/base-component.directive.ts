import { computed, Directive, input } from '@angular/core';

/**
 * Abstract base for all `@invoria/ui` components.
 * Provides the universal `styleClass`, `ariaLabel`, and `domId` inputs
 * shared across primitives in the library.
 */
@Directive()
export abstract class IvBaseComponent {
  /** Additional CSS class(es) appended to the host or root element. */
  styleClass = input<string>('');

  /** Accessible label for the component's root element. */
  ariaLabel = input<string>('');

  /**
   * Sets the `id` attribute on the component's root/inner DOM element.
   * Available on every component in the library so consumers can pass a stable
   * DOM identifier for `aria-labelledby`, `htmlFor` associations, or test selectors.
   */
  domId = input<string | null>(null);

  /** Trimmed `styleClass` value, or `null` when empty. */
  protected readonly extraStyleClass = computed<string | null>(() => {
    const extra = this.styleClass().trim();
    return extra || null;
  });
}
