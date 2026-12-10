import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvStepComponent, IvStepPanelComponent, IvStepperComponent } from '../index';

@Component({
  standalone: true,
  imports: [IvStepperComponent, IvStepComponent, IvStepPanelComponent],
  template: `
    <iv-stepper [(activeStep)]="activeStep" [linear]="linear()">
      <iv-step [value]="1" label="Details" />
      <iv-step [value]="2" label="Items" />
      <iv-step [value]="3" label="Review" />

      <iv-step-panel [value]="1">
        <ng-template #content let-activateStep="activateStep">
          <div class="panel-1">Step 1</div>
          <button type="button" class="next-btn" (click)="activateStep(2)">Next</button>
        </ng-template>
      </iv-step-panel>
      <iv-step-panel [value]="2">
        <div class="panel-2">Step 2</div>
      </iv-step-panel>
      <iv-step-panel [value]="3">
        <div class="panel-3">Step 3</div>
      </iv-step-panel>
    </iv-stepper>
  `,
})
class StepperHostComponent {
  activeStep = signal(1);
  linear = signal(true);
}

describe('IvStepperComponent', () => {
  let fixture: ComponentFixture<StepperHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepperHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StepperHostComponent);
    fixture.detectChanges();
  });

  it('blocks jumping forward in linear mode and advances via activateStep callback', () => {
    const root = fixture.nativeElement as HTMLElement;
    const stepTriggers = root.querySelectorAll<HTMLButtonElement>('.iv-step__trigger');

    expect(stepTriggers[2].disabled).toBe(true);
    stepTriggers[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.activeStep()).toBe(1);

    const nextButton = root.querySelector('.next-btn') as HTMLButtonElement;
    nextButton.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.activeStep()).toBe(2);
    expect(root.querySelector('.panel-2')).toBeTruthy();
    expect(stepTriggers[0].disabled).toBe(false);

    stepTriggers[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.activeStep()).toBe(1);
  });

  it('allows free navigation when linear is false', () => {
    fixture.componentInstance.linear.set(false);
    fixture.detectChanges();

    const stepTriggers = fixture.nativeElement.querySelectorAll(
      '.iv-step__trigger',
    ) as NodeListOf<HTMLButtonElement>;
    stepTriggers[2].click();
    fixture.detectChanges();

    expect(fixture.componentInstance.activeStep()).toBe(3);
    expect(fixture.nativeElement.querySelector('.panel-3')).toBeTruthy();
  });
});
