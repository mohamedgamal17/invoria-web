import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Users } from 'lucide-angular';
import { PageHeaderComponent } from './page-header.component';

@Component({
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Customer Directory"
      description="Manage client accounts"
      eyebrow="Sales"
      [eyebrowIcon]="usersIcon"
    >
      <div slot="headerTop" data-testid="header-top">Breadcrumb</div>
      <button type="button" data-testid="header-action">New Customer</button>
    </app-page-header>
  `,
})
class TestHostComponent {
  readonly usersIcon = Users;
}

describe('PageHeaderComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeaderComponent, TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('renders title, description, eyebrow, and Lucide icon inside iv-card', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-card')).not.toBeNull();
    expect(element.textContent).toContain('Customer Directory');
    expect(element.textContent).toContain('Manage client accounts');
    expect(element.textContent).toContain('Sales');
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();
  });

  it('projects headerTop and default action slots', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('[data-testid="header-top"]')?.textContent).toContain(
      'Breadcrumb',
    );
    expect(element.querySelector('[data-testid="header-action"]')?.textContent).toContain(
      'New Customer',
    );
  });

  it('resolves legacy PrimeIcon string eyebrowIcon to a Lucide SVG', () => {
    const standaloneFixture = TestBed.createComponent(PageHeaderComponent);
    standaloneFixture.componentRef.setInput('title', 'Payables');
    standaloneFixture.componentRef.setInput('description', 'Vendor obligations');
    standaloneFixture.componentRef.setInput('eyebrowIcon', 'pi pi-file');
    standaloneFixture.detectChanges();

    const element = standaloneFixture.nativeElement as HTMLElement;
    expect(element.querySelector('i.pi')).toBeNull();
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();
  });
});
