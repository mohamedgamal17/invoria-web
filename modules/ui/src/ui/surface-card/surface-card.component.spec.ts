import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SurfaceCardComponent } from './surface-card.component';

@Component({
  standalone: true,
  imports: [SurfaceCardComponent],
  template: `
    <app-surface-card [tone]="tone()">
      <div data-testid="card-body">Projected Content</div>
    </app-surface-card>
  `,
})
class TestHostComponent {
  readonly tone = signal<'neutral' | 'accent'>('neutral');
}

describe('SurfaceCardComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let hostComponent: TestHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    hostComponent = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('projects content inside an iv-card with outlined variant for neutral tone', () => {
    const element = fixture.nativeElement as HTMLElement;
    const body = element.querySelector('[data-testid="card-body"]');
    const section = element.querySelector('section.iv-card');

    expect(body?.textContent).toContain('Projected Content');
    expect(section?.classList.contains('iv-card--variant-outlined')).toBe(true);
  });

  it('switches to elevated variant when tone is accent', () => {
    hostComponent.tone.set('accent');
    fixture.detectChanges();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section.iv-card');
    expect(section?.classList.contains('iv-card--variant-elevated')).toBe(true);
  });
});
