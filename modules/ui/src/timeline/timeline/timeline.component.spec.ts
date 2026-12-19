import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvTimelineItemComponent } from '../timeline-item/timeline-item.component';
import { IvTimelineComponent } from './timeline.component';

interface AuditEvent {
  readonly status: string;
  readonly timestamp: string;
  readonly note: string;
}

@Component({
  standalone: true,
  imports: [IvTimelineComponent],
  template: `
    <iv-timeline [items]="events" align="alternate">
      <ng-template #opposite let-event>
        <span class="event-time">{{ event.timestamp }}</span>
      </ng-template>
      <ng-template #marker let-event>
        <span class="event-marker">{{ event.status }}</span>
      </ng-template>
      <ng-template #content let-event>
        <p class="event-note">{{ event.note }}</p>
      </ng-template>
    </iv-timeline>
  `,
})
class DataTimelineHostComponent {
  readonly events: readonly AuditEvent[] = [
    { status: 'Draft', timestamp: '09:00', note: 'Created purchase order' },
    { status: 'Approved', timestamp: '10:30', note: 'Approved by manager' },
  ];
}

@Component({
  standalone: true,
  imports: [IvTimelineComponent, IvTimelineItemComponent],
  template: `
    <iv-timeline>
      <iv-timeline-item>
        <span ivTimelineOpposite>Step 1</span>
        <div>Ordered</div>
      </iv-timeline-item>
      <iv-timeline-item [last]="true">
        <span ivTimelineOpposite>Step 2</span>
        <div>Received</div>
      </iv-timeline-item>
    </iv-timeline>
  `,
})
class DeclarativeTimelineHostComponent {}

describe('IvTimelineComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTimelineHostComponent, DeclarativeTimelineHostComponent],
    }).compileComponents();
  });

  it('renders data-driven items with custom marker, opposite, and content templates', () => {
    const fixture: ComponentFixture<DataTimelineHostComponent> = TestBed.createComponent(
      DataTimelineHostComponent,
    );
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.iv-timeline__event').length).toBe(2);
    expect(root.querySelectorAll('.iv-timeline__connector').length).toBe(1);
    expect(root.querySelector('.event-marker')?.textContent).toBe('Draft');
    expect(root.querySelector('.event-note')?.textContent).toBe('Created purchase order');
  });

  it('renders declarative iv-timeline-item children', () => {
    const fixture: ComponentFixture<DeclarativeTimelineHostComponent> = TestBed.createComponent(
      DeclarativeTimelineHostComponent,
    );
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('iv-timeline-item').length).toBe(2);
    expect(root.querySelectorAll('.iv-timeline-item__connector').length).toBe(1);
  });
});
