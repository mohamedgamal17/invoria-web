import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvAlertComponent } from './alert.component';

@Component({
  standalone: true,
  imports: [IvAlertComponent],
  template: `
    <iv-alert severity="warning" title="Stock Warning">
      Only 2 units remain.
      <button ivAlertActions type="button" class="retry-btn">Restock</button>
    </iv-alert>
  `,
})
class ProjectedAlertHostComponent {}

describe('IvAlertComponent', () => {
  let fixture: ComponentFixture<IvAlertComponent>;
  let component: IvAlertComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvAlertComponent, ProjectedAlertHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvAlertComponent);
    component = fixture.componentInstance;
  });

  it('renders message and uses status role for info severity', () => {
    fixture.componentRef.setInput('message', 'Settings saved.');
    fixture.detectChanges();

    const alertElement = fixture.nativeElement.querySelector('.iv-alert') as HTMLElement;
    expect(alertElement.getAttribute('role')).toBe('status');
    expect(alertElement.textContent).toContain('Settings saved.');
  });

  it('uses alert role for danger and warning severities', () => {
    fixture.componentRef.setInput('severity', 'danger');
    fixture.componentRef.setInput('message', 'Price must be greater than zero.');
    fixture.detectChanges();

    const alertElement = fixture.nativeElement.querySelector('.iv-alert') as HTMLElement;
    expect(alertElement.getAttribute('role')).toBe('alert');
    expect(alertElement.classList.contains('iv-alert--severity-danger')).toBe(true);
  });

  it('emits closed when dismiss button is clicked', () => {
    let closedCount = 0;
    component.closed.subscribe(() => {
      closedCount += 1;
    });

    fixture.componentRef.setInput('closable', true);
    fixture.componentRef.setInput('message', 'Dismiss me');
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector('.iv-alert__close') as HTMLButtonElement;
    closeButton.click();
    expect(closedCount).toBe(1);
  });

  it('projects body content and actions slot', () => {
    const hostFixture = TestBed.createComponent(ProjectedAlertHostComponent);
    hostFixture.detectChanges();

    const root = hostFixture.nativeElement as HTMLElement;
    expect(root.querySelector('.iv-alert__title')?.textContent?.trim()).toBe('Stock Warning');
    expect(root.querySelector('.iv-alert__message')?.textContent).toContain('Only 2 units remain.');
    expect(root.querySelector('.retry-btn')).toBeTruthy();
  });
});
