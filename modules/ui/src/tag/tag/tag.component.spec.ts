import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Check, LucideAngularModule } from 'lucide-angular';
import { IV_TAG_COMPONENTS, type IvTagRounded, type IvTagSize, type IvTagTone, type IvTagVariant } from '../index';

@Component({
  standalone: true,
  imports: [...IV_TAG_COMPONENTS, LucideAngularModule],
  template: `
    <iv-tag
      [tone]="tone()"
      [variant]="variant()"
      [size]="size()"
      [rounded]="rounded()"
      [removable]="removable()"
      [styleClass]="styleClass()"
      (removed)="removedCount = removedCount + 1"
    >
      @if (withDot()) {
        <iv-tag-dot />
      }
      @if (withIcon()) {
        <lucide-icon [img]="checkIcon" [size]="12" />
      }
      {{ label() }}
    </iv-tag>
  `,
})
class TagHostComponent {
  tone = signal<IvTagTone>('neutral');
  variant = signal<IvTagVariant>('subtle');
  size = signal<IvTagSize>('sm');
  rounded = signal<IvTagRounded>('md');
  removable = signal(false);
  styleClass = signal('');
  withDot = signal(false);
  withIcon = signal(false);
  label = signal('Active');
  removedCount = 0;
  readonly checkIcon = Check;
}

describe('IvTagComponent', () => {
  let fixture: ComponentFixture<TagHostComponent>;
  let host: TagHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TagHostComponent);
    host = fixture.componentInstance;
  });

  it('renders projected label and default tone/variant classes', () => {
    fixture.detectChanges();

    const tagElement = fixture.nativeElement.querySelector('.iv-tag') as HTMLElement;
    expect(tagElement.textContent?.trim()).toBe('Active');
    expect(tagElement.classList.contains('iv-tag--tone-neutral')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--variant-subtle')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--sm')).toBe(true);
  });

  it('applies tone, variant, size, rounded, and custom styleClass', () => {
    host.label.set('Urgent');
    host.tone.set('danger');
    host.variant.set('solid');
    host.size.set('md');
    host.rounded.set('pill');
    host.styleClass.set('custom-badge');
    fixture.detectChanges();

    const tagElement = fixture.nativeElement.querySelector('.iv-tag') as HTMLElement;
    expect(tagElement.classList.contains('iv-tag--tone-danger')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--variant-solid')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--md')).toBe(true);
    expect(tagElement.classList.contains('iv-tag--rounded-pill')).toBe(true);
    expect(tagElement.classList.contains('custom-badge')).toBe(true);
  });

  it('renders composed iv-tag-dot and projected icon', () => {
    host.withDot.set(true);
    host.withIcon.set(true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('iv-tag-dot .iv-tag__dot')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('lucide-icon')).toBeTruthy();
  });

  it('emits removed when remove button is clicked', () => {
    host.removable.set(true);
    fixture.detectChanges();

    const removeButton = fixture.nativeElement.querySelector('.iv-tag__remove') as HTMLButtonElement;
    expect(removeButton).toBeTruthy();
    removeButton.click();

    expect(host.removedCount).toBe(1);
  });
});
