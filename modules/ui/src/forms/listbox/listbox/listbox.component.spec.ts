import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IV_LISTBOX_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [...IV_LISTBOX_COMPONENTS],
  template: `
    <iv-listbox [(value)]="selected" [multiple]="multiple()">
      <iv-option-group>
        <iv-option-group-label>Statuses</iv-option-group-label>
        <iv-option value="active">Active</iv-option>
        <iv-option value="pending">Pending</iv-option>
        <iv-option value="disabled" [disabled]="true">Disabled</iv-option>
      </iv-option-group>
    </iv-listbox>
  `,
})
class ListboxHostComponent {
  selected = signal<string | readonly string[] | null>(null);
  multiple = signal(false);
}

describe('IvListboxComponent', () => {
  it('selects single and multiple options cleanly', () => {
    const fixture = TestBed.createComponent(ListboxHostComponent);
    fixture.detectChanges();

    const options = fixture.nativeElement.querySelectorAll('button[role="option"]') as NodeListOf<HTMLButtonElement>;
    expect(options.length).toBe(3);

    options[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe('active');
    expect(options[0].getAttribute('aria-selected')).toBe('true');

    fixture.componentInstance.multiple.set(true);
    fixture.componentInstance.selected.set(['active']);
    fixture.detectChanges();

    options[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toEqual(['active', 'pending']);
  });

  it('ignores disabled options and supports arrow keyboard selection', () => {
    const fixture = TestBed.createComponent(ListboxHostComponent);
    fixture.detectChanges();

    const options = fixture.nativeElement.querySelectorAll('button[role="option"]') as NodeListOf<HTMLButtonElement>;
    options[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBeNull();

    const listbox = fixture.nativeElement.querySelector('[role="listbox"]') as HTMLElement;
    listbox.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    listbox.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe('active');
  });
});
