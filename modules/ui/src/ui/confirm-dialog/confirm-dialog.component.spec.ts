import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { ConfirmDialogService } from './confirm-dialog.service';

describe('ConfirmDialogComponent', () => {
  let fixture: ComponentFixture<ConfirmDialogComponent>;
  let service: ConfirmDialogService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent],
    }).compileComponents();

    service = TestBed.inject(ConfirmDialogService);
    fixture = TestBed.createComponent(ConfirmDialogComponent);
    fixture.detectChanges();
  });

  it('renders iv-dialog with header, message, and action iv-buttons when active', () => {
    const results: boolean[] = [];
    service
      .confirm({
        header: 'Delete Item',
        message: 'Are you sure you want to delete this item?',
        severity: 'danger',
        acceptLabel: 'Delete',
        rejectLabel: 'Keep',
      })
      .subscribe((accepted) => results.push(accepted));

    fixture.detectChanges();

    const portalContent = document.body.textContent ?? '';
    expect(portalContent).toContain('Delete Item');
    expect(portalContent).toContain('Are you sure you want to delete this item?');
    expect(portalContent).toContain('Delete');
    expect(portalContent).toContain('Keep');
    expect(document.body.querySelector('.iv-danger-btn')).not.toBeNull();

    const buttons = Array.from(
      document.body.querySelectorAll('iv-button button'),
    ) as HTMLButtonElement[];
    const acceptButton = buttons.find((button) => button.textContent?.includes('Delete'));
    acceptButton?.click();
    fixture.detectChanges();

    expect(results).toEqual([true]);
  });

  it('resolves false when reject button is clicked', () => {
    const results: boolean[] = [];
    service
      .confirm({
        header: 'Discard changes',
        message: 'Unsaved edits will be lost.',
        rejectLabel: 'Stay',
      })
      .subscribe((accepted) => results.push(accepted));

    fixture.detectChanges();

    const buttons = Array.from(
      document.body.querySelectorAll('iv-button button'),
    ) as HTMLButtonElement[];
    const rejectButton = buttons.find((button) => button.textContent?.includes('Stay'));
    rejectButton?.click();
    fixture.detectChanges();

    expect(results).toEqual([false]);
  });
});
