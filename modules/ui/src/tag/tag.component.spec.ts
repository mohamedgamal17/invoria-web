import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Check } from 'lucide-angular';
import { IvTagComponent } from './tag.component';

@Component({
  standalone: true,
  imports: [IvTagComponent],
  template: `<iv-tag tone="success" variant="outline">Projected Label</iv-tag>`,
})
class ProjectedTagHostComponent {}

describe('IvTagComponent', () => {
  let fixture: ComponentFixture<IvTagComponent>;
  let component: IvTagComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvTagComponent, ProjectedTagHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvTagComponent);
    component = fixture.componentInstance;
  });

  it('renders value text and default tone/variant classes', () => {
    fixture.componentRef.setInput('value', 'Active');
    fixture.detectChanges();

    const tagElement = fixture.nativeElement.querySelector('.iv-tag') as HTMLElement;
    expect(tagElement.textContent?.trim()).toBe('Active');
    expect(tagElement.classList.contains('iv-tag--tone-neutral')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--variant-subtle')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--sm')).toBe(true);
  });

  it('applies tone, variant, size, rounded, and custom styleClass', () => {
    fixture.componentRef.setInput('value', 'Urgent');
    fixture.componentRef.setInput('tone', 'danger');
    fixture.componentRef.setInput('variant', 'solid');
    fixture.componentRef.setInput('size', 'md');
    fixture.componentRef.setInput('rounded', 'pill');
    fixture.componentRef.setInput('styleClass', 'custom-badge');
    fixture.detectChanges();

    const tagElement = fixture.nativeElement.querySelector('.iv-tag') as HTMLElement;
    expect(tagElement.classList.contains('iv-tag--tone-danger')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--variant-solid')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--md')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--rounded-pill')).toBe(true);
    expect(tagElement.classList.contains('custom-badge')).toBe(true);
  });

  it('renders indicator dot and Lucide icon when configured', () => {
    fixture.componentRef.setInput('value', 'Completed');
    fixture.componentRef.setInput('dot', true);
    fixture.componentRef.setInput('icon', Check);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.iv-tag__dot')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.iv-tag__icon')).toBeTruthy();
  });

  it('emits removed when remove button is clicked', () => {
    let removedCount = 0;
    component.removed.subscribe(() => {
      removedCount += 1;
    });

    fixture.componentRef.setInput('value', 'Filter');
    fixture.componentRef.setInput('removable', true);
    fixture.detectChanges();

    const removeButton = fixture.nativeElement.querySelector('.iv-tag__remove') as HTMLButtonElement;
    expect(removeButton).toBeTruthy();
    removeButton.click();

    expect(removedCount).toBe(1);
  });

  it('supports projected content when value input is empty', () => {
    const hostFixture = TestBed.createComponent(ProjectedTagHostComponent);
    hostFixture.detectChanges();

    const tagElement = hostFixture.nativeElement.querySelector('.iv-tag') as HTMLElement;
    expect(tagElement.textContent?.trim()).toBe('Projected Label');
    expect(tagElement.classList.contains('iv-tag--tone-success')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--variant-outline')).toBe(true);
  });
});
