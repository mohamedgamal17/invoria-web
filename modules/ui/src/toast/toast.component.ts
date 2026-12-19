import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { IV_ALERT_COMPONENTS } from '../alert';
import { IvBaseComponent } from '../common';
import { IvToastService } from './toast.service';
import type { IvToastPosition } from './toast.types';

/**
 * Toast notification host (`iv-toast`) rendering queued messages from `IvToastService`.
 */
@Component({
  selector: 'iv-toast',
  standalone: true,
  imports: [...IV_ALERT_COMPONENTS, LucideAngularModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvToastComponent extends IvBaseComponent {
  position = input<IvToastPosition>('top-right');
  key = input<string | null>(null);
  maxVisible = input<number>(5);

  private readonly toastService = inject(IvToastService);

  protected readonly visibleItems = computed(() => {
    const channelKey = this.key();
    const filtered = this.toastService
      .items()
      .filter((item) => (channelKey ? item.key === channelKey : item.key === null));
    const limit = Math.max(1, this.maxVisible());
    return filtered.slice(-limit);
  });

  protected readonly containerClasses = computed(() => {
    const classes = ['iv-toast-container', `iv-toast-container--${this.position()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected onDismiss(toastId: string): void {
    this.toastService.dismiss(toastId);
  }

  protected onMouseEnter(toastId: string): void {
    this.toastService.pause(toastId);
  }

  protected onMouseLeave(toastId: string): void {
    this.toastService.resume(toastId);
  }
}
