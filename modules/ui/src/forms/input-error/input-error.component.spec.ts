import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import type { IvSize } from '../../common';
import { IvInputErrorComponent } from './input-error.component';

@Component({
  standalone: true,
  imports: [IvInputErrorComponent],
  template: `
    <iv-input-error
      [size]="size()"
      [showIcon]="showIcon()"
      [domId]="domId()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
    >
      {{ message() }}
    </iv-input-error>
  `,
})
class TestInputErrorHostComponent {
  readonly message = signal('This field is required.');
  readonly size = signal<IvSize>('xs');
  readonly showIcon = signal(false);
  readonly domId = signal<string | null>(null);
  readonly ariaLabel = signal('');
  readonly styleClass = signal('');
}

describe('IvInputErrorComponent', () => {
  let fixture: ComponentFixture<TestInputErrorHostComponent>;
  let host: TestInputErrorHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestInputErrorHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestInputErrorHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  function getErrorElement(): HTMLElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector('p.iv-input-error');
  }

  it('renders projected error message with alert role and default xs size class', () => {
    const errorElement = getErrorElement();
    expect(errorElement).not.toBeNull();
    expect(errorElement?.textContent?.trim()).toBe('This field is required.');
    expect(errorElement?.classList.contains('iv-input-error--xs')).toBe(true);
    expect(errorElement?.getAttribute('role')).toBe('alert');
    expect(errorElement?.getAttribute('aria-live')).toBe('polite');
    expect(errorElement?.querySelector('.iv-input-error__icon')).toBeNull();
  });

  it('binds size, domId, ariaLabel, and styleClass inputs', () => {
    host.size.set('sm');
    host.domId.set('email-error');
    host.ariaLabel.set('Email validation error');
    host.styleClass.set('custom-error');
    fixture.detectChanges();

    const errorElement = getErrorElement();
    expect(errorElement?.classList.contains('iv-input-error--sm')).toBe(true);
    expect(errorElement?.classList.contains('custom-error')).toBe(true);
    expect(errorElement?.getAttribute('id')).toBe('email-error');
    expect(errorElement?.getAttribute('aria-label')).toBe('Email validation error');
  });

  it('renders icon when showIcon is true', () => {
    host.showIcon.set(true);
    fixture.detectChanges();

    const errorElement = getErrorElement();
    expect(errorElement?.querySelector('.iv-input-error__icon lucide-icon')).not.toBeNull();
  });
});
