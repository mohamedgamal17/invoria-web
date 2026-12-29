import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { AuditCardComponent } from './audit-card.component';

describe('AuditCardComponent', () => {
  let fixture: ComponentFixture<AuditCardComponent>;
  let component: AuditCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render default eyebrow, title, and em-dash fallbacks when empty', () => {
    const textContent = fixture.nativeElement.textContent as string;
    expect(textContent).toContain('Audit');
    expect(textContent).toContain('Lifecycle Information');
    expect(textContent).toContain('Created');
    expect(textContent).toContain('Last Modified');
    const dashes = textContent.match(/—/g) ?? [];
    expect(dashes.length).toBe(2);
  });

  it('should render formatted timestamps when provided', () => {
    fixture.componentRef.setInput('createdAt', '2026-05-10T09:00:00Z');
    fixture.componentRef.setInput('lastModifiedAt', '2026-10-12T15:30:00Z');
    fixture.detectChanges();

    const textContent = fixture.nativeElement.textContent as string;
    expect(textContent).toContain('2026');
    expect(textContent).not.toContain('—');
  });

  it('should support custom eyebrow and title inputs', () => {
    fixture.componentRef.setInput('eyebrow', 'History');
    fixture.componentRef.setInput('title', 'Record Metadata');
    fixture.detectChanges();

    const textContent = fixture.nativeElement.textContent as string;
    expect(textContent).toContain('History');
    expect(textContent).toContain('Record Metadata');
  });
});
