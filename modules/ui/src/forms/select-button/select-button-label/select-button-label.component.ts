import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'iv-select-button-label',
  standalone: true,
  templateUrl: './select-button-label.component.html',
  styleUrl: './select-button-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvSelectButtonLabelComponent {}
