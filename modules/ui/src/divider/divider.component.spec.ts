import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvDividerComponent } from './divider.component';

describe('IvDividerComponent', () => {
  let fixture: ComponentFixture<IvDividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvDividerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvDividerComponent);
  });

  it('renders horizontal separator by default', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement.querySelector('.iv-divider') as HTMLElement;
    expect(element.getAttribute('role')).toBe('separator');
    expect(element.getAttribute('aria-orientation')).toBe('horizontal');
    expect(element.classList.contains('iv-divider--solid')).toBe(true);
  });

  it('supports vertical orientation, dashed style, and label alignment', () => {
    fixture.componentRef.setInput('orientation', 'vertical');
    fixture.componentRef.setInput('variant', 'dashed');
    fixture.componentRef.setInput('label', 'OR');
    fixture.componentRef.setInput('align', 'start');
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    const dividerElement = hostElement.querySelector('.iv-divider') as HTMLElement;
    expect(hostElement.classList.contains('iv-divider-host--vertical')).toBe(true);
    expect(dividerElement.getAttribute('aria-orientation')).toBe('vertical');
    expect(dividerElement.classList.contains('iv-divider--dashed')).toBe(true);
    expect(dividerElement.classList.contains('iv-divider--has-label')).toBe(true);
    expect(dividerElement.textContent).toContain('OR');
  });
});
