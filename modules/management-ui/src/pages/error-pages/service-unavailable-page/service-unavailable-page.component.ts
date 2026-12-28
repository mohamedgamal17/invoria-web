import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Home, LucideAngularModule, RefreshCw } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-service-unavailable-page',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './service-unavailable-page.component.html',
})
export class ServiceUnavailablePageComponent {
  private readonly router = inject(Router);
  protected readonly refreshIcon = RefreshCw;
  protected readonly homeIcon = Home;

  retry(): void {
    window.location.reload();
  }

  goDashboard(): void {
    void this.router.navigate(['/']);
  }
}
