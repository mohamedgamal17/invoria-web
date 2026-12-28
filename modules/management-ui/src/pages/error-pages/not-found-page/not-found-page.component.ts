import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ArrowLeft, Home, LucideAngularModule } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS } from '@invoria/ui';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './not-found-page.component.html',
})
export class NotFoundPageComponent {
  private readonly router = inject(Router);
  protected readonly homeIcon = Home;
  protected readonly arrowLeftIcon = ArrowLeft;

  goDashboard(): void {
    void this.router.navigate(['/']);
  }

  goBack(): void {
    window.history.back();
  }
}
