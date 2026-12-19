import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IV_EMPTY_STATE_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [...IV_EMPTY_STATE_COMPONENTS],
  template: `
    <iv-empty-state variant="card" size="lg">
      <iv-empty-media>Icon</iv-empty-media>
      <iv-empty-title>Empty</iv-empty-title>
      <iv-empty-description>Nothing here yet.</iv-empty-description>
      <iv-empty-actions><button type="button">Add</button></iv-empty-actions>
    </iv-empty-state>
  `,
})
class EmptyStateHostComponent {}

describe('IvEmptyStateComponent', () => {
  it('renders composed media, title, description, and actions', () => {
    const fixture = TestBed.createComponent(EmptyStateHostComponent);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.iv-empty-state--card')).toBeTruthy();
    expect(root.querySelector('.iv-empty-state--lg')).toBeTruthy();
    expect(root.querySelector('iv-empty-title')?.textContent?.trim()).toBe('Empty');
    expect(root.querySelector('iv-empty-description')?.textContent?.trim()).toBe('Nothing here yet.');
    expect(root.querySelector('iv-empty-actions button')?.textContent?.trim()).toBe('Add');
  });
});
