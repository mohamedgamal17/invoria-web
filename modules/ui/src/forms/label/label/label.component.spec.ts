import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LucideAngularModule, Mail } from 'lucide-angular';
import type { IvSize } from '../../../common';
import { IV_LABEL_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_LABEL_COMPONENTS],
  template: `
    <iv-label
      [htmlFor]="htmlFor()"
      [size]="size()"
      [required]="required()"
      [disabled]="disabled()"
      [styleClass]="styleClass()"
    >
      @if (showIcon() && iconAtStart()) {
        <iv-label-icon><lucide-icon [img]="icon()" [size]="14" /></iv-label-icon>
      }
      <iv-label-text>{{ text() }}</iv-label-text>
      @if (showIcon() && !iconAtStart()) {
        <iv-label-icon><lucide-icon [img]="icon()" [size]="14" /></iv-label-icon>
      }
    </iv-label>
  `,
})
class TestLabelHostComponent {
  readonly text = signal('Email Address');
  readonly htmlFor = signal<string | null>(null);
  readonly size = signal<IvSize>('md');
  readonly required = signal(false);
  readonly disabled = signal(false);
  readonly styleClass = signal('');
  readonly showIcon = signal(false);
  readonly iconAtStart = signal(true);
  readonly icon = signal(Mail);
}

@Component({
  standalone: true,
  imports: [...IV_LABEL_COMPONENTS],
  template: `
    <iv-label htmlFor="projected-input" [required]="true">
      <span data-testid="projected-text">Projected Label</span>
    </iv-label>
  `,
})
class RawProjectionHostComponent {}

describe('IvLabelComponent', () => {
  let fixture: ComponentFixture<TestLabelHostComponent>;
  let host: TestLabelHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestLabelHostComponent, RawProjectionHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestLabelHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  function getLabel(): HTMLElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector('label.iv-label');
  }

  it('renders projected text and default md size class', () => {
    const label = getLabel();
    expect(label).not.toBeNull();
    expect(label?.textContent).toContain('Email Address');
    expect(label?.querySelector('.iv-label__text')?.textContent?.trim()).toBe('Email Address');
    expect(label?.classList.contains('iv-label--md')).toBe(true);
    expect(label?.getAttribute('for')).toBeNull();
  });

  it('binds htmlFor, size, and styleClass inputs', () => {
    host.text.set('Username');
    host.htmlFor.set('username-input');
    host.size.set('lg');
    host.styleClass.set('custom-label');
    fixture.detectChanges();

    const label = getLabel();
    expect(label?.getAttribute('for')).toBe('username-input');
    expect(label?.classList.contains('iv-label--lg')).toBe(true);
    expect(label?.classList.contains('custom-label')).toBe(true);
  });

  it('renders required indicator when required is true', () => {
    host.required.set(true);
    fixture.detectChanges();

    const label = getLabel();
    const asterisk = label?.querySelector('.iv-label__required');
    expect(label?.classList.contains('iv-label--required')).toBe(true);
    expect(asterisk).not.toBeNull();
    expect(asterisk?.textContent).toBe('*');
  });

  it('applies disabled class and aria-disabled when disabled is true', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    const label = getLabel();
    expect(label?.classList.contains('iv-label--disabled')).toBe(true);
    expect(label?.getAttribute('aria-disabled')).toBe('true');
  });

  it('renders composable icon slots at start or end', () => {
    host.showIcon.set(true);
    host.iconAtStart.set(true);
    fixture.detectChanges();

    let label = getLabel();
    expect(label?.firstElementChild?.tagName.toLowerCase()).toBe('iv-label-icon');
    expect(label?.firstElementChild?.classList.contains('iv-label__icon')).toBe(true);
    expect(label?.querySelector('iv-label-icon lucide-icon')).not.toBeNull();

    host.iconAtStart.set(false);
    fixture.detectChanges();

    label = getLabel();
    expect(label?.lastElementChild?.tagName.toLowerCase()).toBe('iv-label-icon');
  });

  it('renders arbitrary projected content with ng-content', () => {
    const hostFixture = TestBed.createComponent(RawProjectionHostComponent);
    hostFixture.detectChanges();

    const hostElement = hostFixture.nativeElement as HTMLElement;
    const projected = hostElement.querySelector('[data-testid="projected-text"]');
    const label = hostElement.querySelector('label.iv-label');
    expect(projected?.textContent).toBe('Projected Label');
    expect(label?.getAttribute('for')).toBe('projected-input');
    expect(label?.querySelector('.iv-label__required')).not.toBeNull();
  });
});
