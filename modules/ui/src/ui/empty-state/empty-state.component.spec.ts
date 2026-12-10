import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Search } from 'lucide-angular';
import { EmptyStateComponent } from './empty-state.component';

@Component({
  standalone: true,
  imports: [EmptyStateComponent],
  template: `
    <app-empty-state title="No products found" description="Try adjusting your search.">
      <button type="button" data-testid="clear-btn">Clear filters</button>
    </app-empty-state>
  `,
})
class TestHostComponent {}

describe('EmptyStateComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmptyStateComponent, TestHostComponent],
    }).compileComponents();
  });

  it('renders title, description, default Lucide icon, and projected action inside iv-card', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-card')).not.toBeNull();
    expect(element.textContent).toContain('No products found');
    expect(element.textContent).toContain('Try adjusting your search.');
    expect(element.querySelector('[data-testid="clear-btn"]')).not.toBeNull();
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();
  });

  it('accepts both Lucide IvIcon and legacy PrimeIcon strings without rendering <i> tags', () => {
    const fixture = TestBed.createComponent(EmptyStateComponent);
    fixture.componentRef.setInput('title', 'No customers');
    fixture.componentRef.setInput('description', 'Create a customer to get started.');
    fixture.componentRef.setInput('icon', 'pi pi-users');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('i.pi')).toBeNull();
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();

    fixture.componentRef.setInput('icon', Search);
    fixture.detectChanges();
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();
  });
});
