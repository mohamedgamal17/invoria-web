import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IvButtonComponent } from '../index';

@Component({
  standalone: true,
  imports: [...IV_BUTTON_COMPONENTS, LucideAngularModule],
  template: `
    <iv-button
      [variant]="variant()"
      [appearance]="appearance()"
      [size]="size()"
      [shape]="shape()"
      [fullWidth]="fullWidth()"
      [disabled]="disabled()"
      [loading]="loading()"
      [styleClass]="styleClass()"
      (click)="clickCount = clickCount + 1"
    >
      <iv-button-loading>
        <span data-testid="loading-label">Saving...</span>
      </iv-button-loading>
      <iv-button-icon>
        <lucide-icon [img]="plusIcon" [size]="16" />
      </iv-button-icon>
      <iv-button-label>Projected HTML</iv-button-label>
    </iv-button>
  `,
})
class TestHostComponent {
  readonly plusIcon = Plus;
  readonly variant = signal<'primary' | 'secondary'>('primary');
  readonly appearance = signal<'solid' | 'outline' | 'ghost' | 'link'>('solid');
  readonly size = signal<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  readonly shape = signal<'default' | 'rounded' | 'pill'>('default');
  readonly fullWidth = signal(false);
  readonly disabled = signal(false);
  readonly loading = signal(false);
  readonly styleClass = signal('');
  clickCount = 0;
}

describe('IvButtonComponent', () => {
  let component: IvButtonComponent;
  let fixture: ComponentFixture<IvButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvButtonComponent, TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvButtonComponent);
    component = fixture.componentInstance;
  });

  it('renders default variant/appearance/size classes and type button', () => {
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    expect(button).not.toBeNull();
    expect(button?.classList.contains('iv-btn--md')).toBe(true);
    expect(button?.classList.contains('iv-btn--primary')).toBe(true);
    expect(button?.classList.contains('iv-btn--solid')).toBe(true);
    expect(button?.classList.contains('iv-btn--shape-default')).toBe(true);
    expect(button?.getAttribute('type')).toBe('button');
  });

  it('applies size, variant, appearance, shape, fullWidth, and styleClass inputs', () => {
    fixture.componentRef.setInput('size', 'xl');
    fixture.componentRef.setInput('variant', 'secondary');
    fixture.componentRef.setInput('appearance', 'ghost');
    fixture.componentRef.setInput('shape', 'pill');
    fixture.componentRef.setInput('fullWidth', true);
    fixture.componentRef.setInput('styleClass', 'custom-hook');
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    expect(button?.classList.contains('iv-btn--xl')).toBe(true);
    expect(button?.classList.contains('iv-btn--secondary')).toBe(true);
    expect(button?.classList.contains('iv-btn--ghost')).toBe(true);
    expect(button?.classList.contains('iv-btn--shape-pill')).toBe(true);
    expect(button?.classList.contains('iv-btn--full')).toBe(true);
    expect(button?.classList.contains('custom-hook')).toBe(true);
  });

  it('emits click exactly once when enabled and suppresses when disabled', () => {
    fixture.detectChanges();
    let clickCount = 0;
    component.click.subscribe(() => {
      clickCount += 1;
    });

    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    button?.click();
    expect(clickCount).toBe(1);

    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    expect(button?.disabled).toBe(true);
    button?.click();
    expect(clickCount).toBe(1);
  });

  it('shows default spinner when loading without iv-button-loading', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('button')?.disabled).toBe(true);
    expect(element.querySelector('button')?.getAttribute('aria-busy')).toBe('true');
    expect(element.querySelector('.iv-btn__spinner')).not.toBeNull();
  });

  it('projects icon, label, and custom loading slot via composition', () => {
    const hostFixture = TestBed.createComponent(TestHostComponent);
    hostFixture.detectChanges();

    const hostEl = hostFixture.nativeElement as HTMLElement;
    expect(hostEl.querySelector('iv-button-icon')).not.toBeNull();
    expect(hostEl.querySelector('iv-button-label')?.textContent?.trim()).toBe('Projected HTML');
    expect(hostEl.querySelector('[data-testid="loading-label"]')).toBeNull();

    hostFixture.componentInstance.loading.set(true);
    hostFixture.detectChanges();

    expect(hostEl.querySelector('[data-testid="loading-label"]')?.textContent?.trim()).toBe(
      'Saving...',
    );
    expect(hostEl.querySelector('iv-button-label')).toBeNull();
    expect(hostEl.querySelector('iv-button-icon')).toBeNull();
  });
});
