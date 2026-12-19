import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IV_DIVIDER_COMPONENTS, IvDividerComponent } from '../index';

@Component({
  standalone: true,
  imports: [...IV_DIVIDER_COMPONENTS],
  template: `
    <iv-divider orientation="vertical" variant="dashed" align="start">
      <iv-divider-label>OR</iv-divider-label>
    </iv-divider>
  `,
})
class TestDividerHostComponent {}

describe('IvDividerComponent', () => {
  let fixture: ComponentFixture<IvDividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvDividerComponent, TestDividerHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvDividerComponent);
  });

  it('renders horizontal separator by default', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement.querySelector('.iv-divider') as HTMLElement;
    expect(element.getAttribute('role')).toBe('separator');
    expect(element.getAttribute('aria-orientation')).toBe('horizontal');
    expect(element.classList.contains('iv-divider--solid')).toBe(true);
    expect(element.classList.contains('iv-divider--no-label')).toBe(true);
  });

  it('supports vertical orientation, dashed style, and composed iv-divider-label', () => {
    const hostFixture = TestBed.createComponent(TestDividerHostComponent);
    hostFixture.detectChanges();

    const hostElement = hostFixture.nativeElement.querySelector('iv-divider') as HTMLElement;
    const dividerElement = hostElement.querySelector('.iv-divider') as HTMLElement;
    expect(hostElement.classList.contains('iv-divider-host--vertical')).toBe(true);
    expect(dividerElement.getAttribute('aria-orientation')).toBe('vertical');
    expect(dividerElement.classList.contains('iv-divider--dashed')).toBe(true);
    expect(dividerElement.classList.contains('iv-divider--has-label')).toBe(true);
    expect(dividerElement.textContent).toContain('OR');
  });
});
