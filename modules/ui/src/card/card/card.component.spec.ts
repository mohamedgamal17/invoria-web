import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IV_CARD_COMPONENTS, IvCardComponent } from '../index';

@Component({
  standalone: true,
  imports: [IvCardComponent],
  template: `
    <iv-card variant="elevated" size="lg" padding="sm">
      <div ivCardHeader data-testid="card-header">Header</div>
      <p data-testid="card-body">Body content</p>
      <div ivCardFooter data-testid="card-footer">Footer</div>
    </iv-card>
  `,
})
class TestHostComponent {}

@Component({
  standalone: true,
  imports: [...IV_CARD_COMPONENTS],
  template: `
    <iv-card variant="outlined">
      <iv-card-header>
        <iv-card-title>Settings</iv-card-title>
        <iv-card-description>Manage defaults</iv-card-description>
        <iv-card-actions><button type="button">Edit</button></iv-card-actions>
      </iv-card-header>
      <iv-card-body>Main body</iv-card-body>
      <iv-card-footer>Footer bar</iv-card-footer>
    </iv-card>
  `,
})
class ComposedCardHostComponent {}

describe('IvCardComponent', () => {
  let fixture: ComponentFixture<IvCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvCardComponent, TestHostComponent, ComposedCardHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvCardComponent);
  });

  it('renders with default variant, size, and padding classes', () => {
    fixture.detectChanges();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(section).not.toBeNull();
    expect(section?.classList.contains('iv-card')).toBe(true);
    expect(section?.classList.contains('iv-card--variant-default')).toBe(true);
    expect(section?.classList.contains('iv-card--size-md')).toBe(true);
    expect(section?.classList.contains('iv-card--padding-md')).toBe(true);
    expect(section?.getAttribute('aria-label')).toBeNull();
  });

  it('applies variant, size, padding, styleClass, and ariaLabel inputs', () => {
    fixture.componentRef.setInput('variant', 'outlined');
    fixture.componentRef.setInput('size', 'xl');
    fixture.componentRef.setInput('padding', 'none');
    fixture.componentRef.setInput('styleClass', 'custom-card');
    fixture.componentRef.setInput('ariaLabel', 'Summary card');
    fixture.detectChanges();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(section?.classList.contains('iv-card--variant-outlined')).toBe(true);
    expect(section?.classList.contains('iv-card--size-xl')).toBe(true);
    expect(section?.classList.contains('iv-card--padding-none')).toBe(true);
    expect(section?.classList.contains('custom-card')).toBe(true);
    expect(section?.getAttribute('aria-label')).toBe('Summary card');

    fixture.componentRef.setInput('variant', 'filled');
    fixture.componentRef.setInput('size', 'xs');
    fixture.componentRef.setInput('padding', 'lg');
    fixture.detectChanges();

    expect(section?.classList.contains('iv-card--variant-filled')).toBe(true);
    expect(section?.classList.contains('iv-card--size-xs')).toBe(true);
    expect(section?.classList.contains('iv-card--padding-lg')).toBe(true);
  });

  it('projects header, body, and footer slots in order', () => {
    const hostFixture = TestBed.createComponent(TestHostComponent);
    hostFixture.detectChanges();

    const section = (hostFixture.nativeElement as HTMLElement).querySelector('section');
    expect(section?.classList.contains('iv-card--variant-elevated')).toBe(true);
    expect(section?.classList.contains('iv-card--size-lg')).toBe(true);
    expect(section?.classList.contains('iv-card--padding-sm')).toBe(true);

    const children = Array.from(section?.children ?? []);
    expect(children[0]?.getAttribute('data-testid')).toBe('card-header');
    expect(children[1]?.getAttribute('data-testid')).toBe('card-body');
    expect(children[2]?.getAttribute('data-testid')).toBe('card-footer');
  });

  it('supports semantic iv-card-* subcomponents in header, body, and footer order', () => {
    const hostFixture = TestBed.createComponent(ComposedCardHostComponent);
    hostFixture.detectChanges();

    const section = (hostFixture.nativeElement as HTMLElement).querySelector('section');
    const children = Array.from(section?.children ?? []);
    expect(children[0]?.tagName.toLowerCase()).toBe('iv-card-header');
    expect(children[1]?.tagName.toLowerCase()).toBe('iv-card-body');
    expect(children[2]?.tagName.toLowerCase()).toBe('iv-card-footer');
    expect(section?.querySelector('iv-card-title')?.textContent?.trim()).toBe('Settings');
    expect(section?.querySelector('iv-card-description')?.textContent?.trim()).toBe('Manage defaults');
  });
});
