import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { type FinancialObligation, FinancialObligationStatus } from '@invoria/utils';
import { FinancialObligationOverviewCardComponent } from './financial-obligation-overview-card.component';

const sampleObligation: FinancialObligation = {
  id: 'ob_1',
  partyId: 'party_123',
  sourceId: 'src_456',
  party: { id: 'party_123', name: 'Alpha Industrial Supplies' },
  source: { id: 'src_456', purchaseNumber: 'PO-2026-0042' },
  amount: 25000,
  outstandingAmount: 8500,
  status: FinancialObligationStatus.PartiallyPaid,
  createdAt: '2026-10-10T08:00:00Z',
  createdBy: 'admin',
  lastModifiedAt: '2026-11-01T12:00:00Z',
  lastModifiedBy: 'auditor',
};

describe('FinancialObligationOverviewCardComponent', () => {
  let component: FinancialObligationOverviewCardComponent;
  let fixture: ComponentFixture<FinancialObligationOverviewCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialObligationOverviewCardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(FinancialObligationOverviewCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('obligation', sampleObligation);
    fixture.componentRef.setInput('entityLabel', 'Payable');
    fixture.componentRef.setInput('partyLabel', 'Supplier');
    fixture.componentRef.setInput('sourceLabel', 'Purchase Order');
    fixture.componentRef.setInput('partyRoute', '/suppliers');
    fixture.componentRef.setInput('sourceRoute', '/procurement');
    fixture.componentRef.setInput('sourceDisplayKey', 'purchaseNumber');
    fixture.componentRef.setInput('currencyCode', 'EGP');
    fixture.detectChanges();
  });

  it('renders obligation information, status pill, financial summary, and audit trail', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Payable Information');
    expect(element.textContent).toContain('Alpha Industrial Supplies');
    expect(element.textContent).toContain('PO-2026-0042');
    expect(element.textContent).toContain('EGP 25,000.00');
    expect(element.textContent).toContain('EGP 8,500.00');
    expect(element.textContent).toContain('admin');
    expect(element.textContent).toContain('auditor');
    expect(element.querySelector('.iv-status-pill')).not.toBeNull();
    expect(element.querySelector('p-tag')).toBeNull();
  });

  it('emits settleRequest when Settle iv-button is clicked', () => {
    let settleEmitted = false;
    component.settleRequest.subscribe(() => {
      settleEmitted = true;
    });

    const settleButton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('iv-button button'),
    ).find((button) => button.textContent?.includes('Settle')) as HTMLButtonElement | undefined;
    settleButton?.click();

    expect(settleEmitted).toBe(true);
  });

  it('hides Settle button when outstandingAmount is zero', () => {
    fixture.componentRef.setInput('obligation', {
      ...sampleObligation,
      outstandingAmount: 0,
      status: FinancialObligationStatus.Paid,
    });
    fixture.detectChanges();

    const settleButton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('iv-button button'),
    ).find((button) => button.textContent?.includes('Settle'));
    expect(settleButton).toBeUndefined();
  });
});
