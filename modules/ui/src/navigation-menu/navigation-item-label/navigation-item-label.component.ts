import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-navigation-item-label`) inside `<iv-navigation-item>`.
 */
@Component({
  selector: 'iv-navigation-item-label',
  standalone: true,
  templateUrl: './navigation-item-label.component.html',
  styleUrl: './navigation-item-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-item__label',
  },
})
export class IvNavigationItemLabelComponent extends IvBaseComponent {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  getText(): string {
    return this.elementRef.nativeElement.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }
}
