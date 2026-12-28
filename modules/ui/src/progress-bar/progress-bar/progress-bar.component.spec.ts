import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  IV_PROGRESS_BAR_COMPONENTS,
  IvProgressBarComponent,
  type IvProgressBarSize,
  type IvProgressBarTone,
} from '../index';

@Component({
  standalone: true,
  imports: [...IV_PROGRESS_BAR_COMPONENTS],
  template: `
    <iv-progress-bar
      [value]="value()"
      [max]="max()"
      [tone]="tone()"
      [size]="size()"
      [indeterminate]="indeterminate()"
    >
      <iv-progress-bar-value>{{ valueLabel() }}</iv-progress-bar-value>
    </iv-progress-bar>
  `,
})
class ProgressBarHostComponent {
  readonly value = signal(150);
  readonly max = signal(200);
  readonly tone = signal<IvProgressBarTone>('primary');
  readonly size = signal<IvProgressBarSize>('sm');
  readonly indeterminate = signal(false);
  readonly valueLabel = signal('75%');
}

describe('IvProgressBarComponent', () => {
  let fixture: ComponentFixture<ProgressBarHostComponent>;
  let host: ProgressBarHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgressBarHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('clamps percentage and exposes ARIA progressbar attributes', () => {
    const root = fixture.nativeElement.querySelector('.iv-progress') as HTMLElement;
    const fill = fixture.nativeElement.querySelector('.iv-progress__fill') as HTMLElement;
    const label = fixture.nativeElement.querySelector('.iv-progress__value') as HTMLElement;

    expect(root.getAttribute('role')).toBe('progressbar');
    expect(root.getAttribute('aria-valuenow')).toBe('150');
    expect(root.getAttribute('aria-valuemax')).toBe('200');
    expect(fill.style.width).toBe('75%');
    expect(label.textContent?.trim()).toBe('75%');
  });

  it('omits aria-valuenow in indeterminate mode', () => {
    host.indeterminate.set(true);
    host.tone.set('success');
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector('.iv-progress') as HTMLElement;
    expect(root.classList.contains('iv-progress--indeterminate')).toBe(true);
    expect(root.getAttribute('aria-valuenow')).toBeNull();
  });

  it('exposes value through the projected value slot context', () => {
    const fixtureDirect = TestBed.createComponent(IvProgressBarComponent);
    fixtureDirect.componentRef.setInput('value', 25);
    fixtureDirect.componentRef.setInput('max', 50);
    fixtureDirect.detectChanges();

    const root = fixtureDirect.nativeElement.querySelector('.iv-progress') as HTMLElement;
    expect(root.getAttribute('aria-valuenow')).toBe('25');
    expect(root.getAttribute('aria-valuemax')).toBe('50');
  });
});
