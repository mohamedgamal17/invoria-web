import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Composable status indicator dot (`iv-tag-dot`) inside `<iv-tag>`.
 */
@Component({
  selector: 'iv-tag-dot',
  standalone: true,
  templateUrl: './tag-dot.component.html',
  styleUrl: './tag-dot.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTagDotComponent {}
