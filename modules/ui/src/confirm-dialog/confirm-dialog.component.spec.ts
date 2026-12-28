import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvConfirmDialogComponent } from './confirm-dialog.component';
import { IvConfirmDialogService } from './confirm-dialog.service';

describe('IvConfirmDialogComponent', () => {
  let fixture: ComponentFixture<IvConfirmDialogComponent>;
  let service: IvConfirmDialogService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvConfirmDialogComponent],
    }).compileComponents();

    service = TestBed.inject(IvConfirmDialogService);
    fixture = TestBed.createComponent(IvConfirmDialogComponent);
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
    expect(document.body.querySelector('.iv-confirm-dialog__danger-btn')).not.toBeNull();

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
