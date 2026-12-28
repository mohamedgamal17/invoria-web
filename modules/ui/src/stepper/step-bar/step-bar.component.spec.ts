import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Check, Clock, LucideAngularModule, Package } from 'lucide-angular';
import {
  IV_STEPPER_COMPONENTS,
  type IvStepState,
} from '../index';

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_STEPPER_COMPONENTS],
  template: `
    <iv-step-bar
      [activeIndex]="activeIndex()"
      [pulse]="pulse()"
      [clickable]="clickable()"
      (stepClick)="onStepClick($event)"
    >
      <iv-step-bar-item [state]="firstState()">
        <iv-step-bar-icon><lucide-icon [img]="clockIcon" [size]="15" /></iv-step-bar-icon>
        <iv-step-bar-label>Draft</iv-step-bar-label>
      </iv-step-bar-item>
      <iv-step-bar-item [state]="secondState()">
        <iv-step-bar-icon><lucide-icon [img]="packageIcon" [size]="15" /></iv-step-bar-icon>
        <iv-step-bar-label>Fulfilling</iv-step-bar-label>
      </iv-step-bar-item>
      <iv-step-bar-item [state]="thirdState()">
        <iv-step-bar-icon><lucide-icon [img]="checkIcon" [size]="15" /></iv-step-bar-icon>
        <iv-step-bar-label>Delivered</iv-step-bar-label>
      </iv-step-bar-item>
    </iv-step-bar>
  `,
})
class StepBarHostComponent {
  readonly activeIndex = signal(1);
  readonly pulse = signal(true);
  readonly clickable = signal(false);
  readonly firstState = signal<IvStepState | null>(null);
  readonly secondState = signal<IvStepState | null>(null);
  readonly thirdState = signal<IvStepState | null>(null);
  readonly clockIcon = Clock;
  readonly packageIcon = Package;
  readonly checkIcon = Check;
  readonly clickedIndices: number[] = [];

  onStepClick(event: { index: number }): void {
    this.clickedIndices.push(event.index);
  }
}

describe('IvStepBarComponent', () => {
  let fixture: ComponentFixture<StepBarHostComponent>;
  let host: StepBarHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepBarHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StepBarHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('derives complete, active, and pending states from activeIndex', () => {
    const items = fixture.nativeElement.querySelectorAll(
      '.iv-step-bar__item',
    ) as NodeListOf<HTMLElement>;
    expect(items[0].classList.contains('iv-step-bar__item--complete')).toBe(true);
    expect(items[1].classList.contains('iv-step-bar__item--active')).toBe(true);
    expect(items[1].classList.contains('iv-step-bar__item--pulse')).toBe(true);
    expect(items[2].classList.contains('iv-step-bar__item--pending')).toBe(true);
  });

  it('supports explicit error state override and clickable stepClick output', () => {
    host.secondState.set('error');
    host.clickable.set(true);
    fixture.detectChanges();

    const items = fixture.nativeElement.querySelectorAll(
      '.iv-step-bar__item',
    ) as NodeListOf<HTMLElement>;
    expect(items[1].classList.contains('iv-step-bar__item--error')).toBe(true);

    const buttons = fixture.nativeElement.querySelectorAll(
      '.iv-step-bar__node',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[0].click();
    expect(host.clickedIndices).toEqual([0]);
  });
});
