import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable label slot (`iv-tree-item-label`) inside `<iv-tree-item>`.
 */
@Component({
  selector: 'iv-tree-item-label',
  standalone: true,
  templateUrl: './tree-item-label.component.html',
  styleUrl: './tree-item-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-tree-item__label-slot',
  },
})
export class IvTreeItemLabelComponent extends IvBaseComponent {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  getText(): string {
    return this.elementRef.nativeElement.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }
}
