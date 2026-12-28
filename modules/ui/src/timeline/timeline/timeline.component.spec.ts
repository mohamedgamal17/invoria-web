import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IV_TIMELINE_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [...IV_TIMELINE_COMPONENTS],
  template: `
    <iv-timeline align="alternate">
      <iv-timeline-item>
        <iv-timeline-opposite>
          <span class="event-time">09:00</span>
        </iv-timeline-opposite>
        <iv-timeline-marker>
          <span class="event-marker">Draft</span>
        </iv-timeline-marker>
        <iv-timeline-content>
          <p class="event-note">Created purchase order</p>
        </iv-timeline-content>
      </iv-timeline-item>
      <iv-timeline-item>
        <iv-timeline-opposite>
          <span class="event-time">10:30</span>
        </iv-timeline-opposite>
        <iv-timeline-marker>
          <span class="event-marker">Approved</span>
        </iv-timeline-marker>
        <iv-timeline-content>
          <p class="event-note">Approved by manager</p>
        </iv-timeline-content>
      </iv-timeline-item>
    </iv-timeline>
  `,
})
class CustomTimelineHostComponent {}

@Component({
  standalone: true,
  imports: [...IV_TIMELINE_COMPONENTS],
  template: `
    <iv-timeline>
      <iv-timeline-item>
        <div>Ordered</div>
      </iv-timeline-item>
      <iv-timeline-item>
        <div>Received</div>
      </iv-timeline-item>
    </iv-timeline>
  `,
})
class DefaultMarkerTimelineHostComponent {}

describe('IvTimelineComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomTimelineHostComponent, DefaultMarkerTimelineHostComponent],
    }).compileComponents();
  });

  it('renders custom opposite, marker, and content slots with connectors between items', () => {
    const fixture: ComponentFixture<CustomTimelineHostComponent> = TestBed.createComponent(
      CustomTimelineHostComponent,
    );
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.iv-timeline-item').length).toBe(2);
    expect(root.querySelectorAll('.iv-timeline-item__connector').length).toBe(1);
    expect(root.querySelector('.event-marker')?.textContent?.trim()).toBe('Draft');
    expect(root.querySelector('.event-note')?.textContent?.trim()).toBe('Created purchase order');
    expect(root.querySelectorAll('.event-time').length).toBe(2);
  });

  it('renders declarative iv-timeline-item children with default marker dots', () => {
    const fixture: ComponentFixture<DefaultMarkerTimelineHostComponent> =
      TestBed.createComponent(DefaultMarkerTimelineHostComponent);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('iv-timeline-item').length).toBe(2);
    expect(root.querySelectorAll('.iv-timeline-item__dot').length).toBe(2);
    expect(root.querySelectorAll('.iv-timeline-item__connector').length).toBe(1);
  });
});
