import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Check, Clock, Package } from 'lucide-angular';
import { IvStepBarComponent } from './step-bar.component';
import type { IvStepBarItem } from '../stepper.types';

describe('IvStepBarComponent', () => {
  let fixture: ComponentFixture<IvStepBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvStepBarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvStepBarComponent);
  });

  it('derives complete, active, and pending states from activeIndex', () => {
    const steps: readonly IvStepBarItem[] = [
      { label: 'Draft', icon: Clock },
      { label: 'Fulfilling', icon: Package },
      { label: 'Delivered', icon: Check },
    ];

    fixture.componentRef.setInput('steps', steps);
    fixture.componentRef.setInput('activeIndex', 1);
    fixture.componentRef.setInput('pulse', true);
    fixture.detectChanges();

    const items = fixture.nativeElement.querySelectorAll('.iv-step-bar__item') as NodeListOf<HTMLElement>;
    expect(items[0].classList.contains('iv-step-bar__item--complete')).toBe(true);
    expect(items[1].classList.contains('iv-step-bar__item--active')).toBe(true);
    expect(items[1].classList.contains('iv-step-bar__item--pulse')).toBe(true);
    expect(items[2].classList.contains('iv-step-bar__item--pending')).toBe(true);
  });

  it('supports explicit error state override and clickable stepClick output', () => {
    const clicked: number[] = [];
    fixture.componentInstance.stepClick.subscribe((event) => clicked.push(event.index));

    const steps: readonly IvStepBarItem[] = [
      { label: 'Pending' },
      { label: 'Cancelled', state: 'error' },
    ];
    fixture.componentRef.setInput('steps', steps);
    fixture.componentRef.setInput('activeIndex', 1);
    fixture.componentRef.setInput('clickable', true);
    fixture.detectChanges();

    const items = fixture.nativeElement.querySelectorAll('.iv-step-bar__item') as NodeListOf<HTMLElement>;
    expect(items[1].classList.contains('iv-step-bar__item--error')).toBe(true);

    const buttons = fixture.nativeElement.querySelectorAll(
      '.iv-step-bar__node',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[0].click();
    expect(clicked).toEqual([0]);
  });
});
