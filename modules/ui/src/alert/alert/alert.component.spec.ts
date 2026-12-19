import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IV_ALERT_COMPONENTS, type IvAlertSeverity } from '../index';

@Component({
  standalone: true,
  imports: [...IV_ALERT_COMPONENTS],
  template: `
    <iv-alert [severity]="severity()" [closable]="closable()" (closed)="closedCount = closedCount + 1">
      <iv-alert-title>Stock Warning</iv-alert-title>
      <iv-alert-description>Only 2 units remain.</iv-alert-description>
      <iv-alert-actions>
        <button type="button" class="retry-btn">Restock</button>
      </iv-alert-actions>
    </iv-alert>
  `,
})
class ComposedAlertHostComponent {
  severity = signal<IvAlertSeverity>('info');
  closable = signal(false);
  closedCount = 0;
}

@Component({
  standalone: true,
  imports: [...IV_ALERT_COMPONENTS],
  template: `<iv-alert severity="success">Settings saved.</iv-alert>`,
})
class SimpleAlertHostComponent {}

describe('IvAlertComponent', () => {
  let fixture: ComponentFixture<ComposedAlertHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposedAlertHostComponent, SimpleAlertHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ComposedAlertHostComponent);
  });

  it('uses status role for info severity and projects simple content', () => {
    const simpleFixture = TestBed.createComponent(SimpleAlertHostComponent);
    simpleFixture.detectChanges();

    const alertElement = simpleFixture.nativeElement.querySelector('.iv-alert') as HTMLElement;
    expect(alertElement.getAttribute('role')).toBe('status');
    expect(alertElement.textContent).toContain('Settings saved.');
  });

  it('uses alert role for danger and warning severities', () => {
    fixture.componentInstance.severity.set('danger');
    fixture.detectChanges();

    const alertElement = fixture.nativeElement.querySelector('.iv-alert') as HTMLElement;
    expect(alertElement.getAttribute('role')).toBe('alert');
    expect(alertElement.classList.contains('iv-alert--severity-danger')).toBe(true);
  });

  it('emits closed when dismiss button is clicked', () => {
    fixture.componentInstance.closable.set(true);
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector('.iv-alert__close') as HTMLButtonElement;
    closeButton.click();
    expect(fixture.componentInstance.closedCount).toBe(1);
  });

  it('projects title, description, and actions subcomponents', () => {
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('iv-alert-title')?.textContent?.trim()).toBe('Stock Warning');
    expect(root.querySelector('iv-alert-description')?.textContent?.trim()).toBe(
      'Only 2 units remain.',
    );
    expect(root.querySelector('.retry-btn')).toBeTruthy();
  });
});
