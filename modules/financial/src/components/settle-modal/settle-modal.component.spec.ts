import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SettleModalComponent } from './settle-modal.component';

describe('SettleModalComponent', () => {
  let component: SettleModalComponent;
  let fixture: ComponentFixture<SettleModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettleModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SettleModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visible', true);
    fixture.componentRef.setInput('outstandingAmount', 500);
    fixture.componentRef.setInput('currencyCode', 'EGP');
    fixture.detectChanges();
  });

  it('renders iv-dialog, iv-label, iv-number-input, and action iv-buttons when visible', () => {
    expect(document.body.textContent).toContain('Record Settlement');
    expect(document.body.textContent).toContain('EGP 500.00');
    expect(document.body.querySelector('iv-label')).not.toBeNull();
    expect(document.body.querySelector('iv-number-input')).not.toBeNull();
  });

  it('fills full outstanding amount via fillOutstanding()', () => {
    component.fillOutstanding();
    fixture.detectChanges();

    expect(component.form.controls.amount.value).toBe(500);
    expect(component.exceedsOutstanding()).toBe(false);
  });

  it('blocks submit and shows validation alert when amount is zero or exceeds outstanding', () => {
    const emitted: number[] = [];
    component.settle.subscribe((amount) => emitted.push(amount));

    component.submit();
    fixture.detectChanges();
    expect(emitted).toEqual([]);
    expect(document.body.querySelector('[role="alert"]')?.textContent).toContain(
      'greater than zero',
    );

    component.form.controls.amount.setValue(750);
    component.submit();
    fixture.detectChanges();
    expect(emitted).toEqual([]);
    expect(document.body.querySelector('[role="alert"]')?.textContent).toContain(
      'cannot exceed the outstanding balance',
    );
  });

  it('emits settle when a valid amount is submitted', () => {
    const emitted: number[] = [];
    component.settle.subscribe((amount) => emitted.push(amount));

    component.form.controls.amount.setValue(250);
    component.submit();

    expect(emitted).toEqual([250]);
  });

  it('emits cancel when Cancel button is clicked and disables form while settling', () => {
    let cancelled = false;
    component.cancel.subscribe(() => {
      cancelled = true;
    });

    const cancelButton = Array.from(document.body.querySelectorAll('iv-button button')).find(
      (button) => button.textContent?.includes('Cancel'),
    ) as HTMLButtonElement | undefined;
    cancelButton?.click();
    expect(cancelled).toBe(true);

    fixture.componentRef.setInput('settling', true);
    fixture.detectChanges();
    expect(component.form.disabled).toBe(true);
  });
});
