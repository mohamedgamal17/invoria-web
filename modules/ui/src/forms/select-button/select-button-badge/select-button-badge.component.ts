import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'iv-select-button-badge',
  standalone: true,
  templateUrl: './select-button-badge.component.html',
  styleUrl: './select-button-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvSelectButtonBadgeComponent {}
