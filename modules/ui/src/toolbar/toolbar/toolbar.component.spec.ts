import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IV_TOOLBAR_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [...IV_TOOLBAR_COMPONENTS],
  template: `
    <iv-toolbar variant="card">
      <iv-toolbar-start>Back</iv-toolbar-start>
      <iv-toolbar-center>Title</iv-toolbar-center>
      <iv-toolbar-end>Save</iv-toolbar-end>
    </iv-toolbar>
  `,
})
class ToolbarHostComponent {}

describe('IvToolbarComponent', () => {
  it('renders start, center, and end slots', () => {
    const fixture = TestBed.createComponent(ToolbarHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('iv-toolbar-start')?.textContent?.trim()).toBe('Back');
    expect(root.querySelector('iv-toolbar-center')?.textContent?.trim()).toBe('Title');
    expect(root.querySelector('iv-toolbar-end')?.textContent?.trim()).toBe('Save');
  });
});
