import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IV_ITEM_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [...IV_ITEM_COMPONENTS],
  template: `
    <iv-item [active]="active()" [disabled]="disabled()" (click)="clicks = clicks + 1">
      <iv-item-media>IC</iv-item-media>
      <iv-item-content>
        <iv-item-title>Customers</iv-item-title>
        <iv-item-description>Wholesale</iv-item-description>
      </iv-item-content>
      <iv-item-trailing>24</iv-item-trailing>
    </iv-item>
  `,
})
class ItemHostComponent {
  active = signal(false);
  disabled = signal(false);
  clicks = 0;
}

describe('IvItemComponent', () => {
  it('renders composed media, content, title, description, and trailing slots', () => {
    const fixture = TestBed.createComponent(ItemHostComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.iv-item-media')?.textContent?.trim()).toBe('IC');
    expect(element.querySelector('.iv-item-title')?.textContent?.trim()).toBe('Customers');
    expect(element.querySelector('.iv-item-description')?.textContent?.trim()).toBe('Wholesale');
    expect(element.querySelector('.iv-item-trailing')?.textContent?.trim()).toBe('24');

    const button = element.querySelector('button.iv-item') as HTMLButtonElement;
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('blocks click emission when disabled and sets active aria-current', () => {
    const fixture = TestBed.createComponent(ItemHostComponent);
    fixture.componentInstance.active.set(true);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button.iv-item') as HTMLButtonElement;
    expect(button.getAttribute('aria-current')).toBe('page');
    button.click();
    expect(fixture.componentInstance.clicks).toBe(0);
  });
});
