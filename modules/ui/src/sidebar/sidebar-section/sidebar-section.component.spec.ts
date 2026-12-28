import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvSidebarComponent } from '../sidebar';
import { IvSidebarSectionComponent, IvSidebarSectionLabelComponent } from '../index';

@Component({
  standalone: true,
  imports: [IvSidebarComponent, IvSidebarSectionComponent, IvSidebarSectionLabelComponent],
  template: `
    <iv-sidebar [collapsed]="collapsed()">
      <iv-sidebar-section [styleClass]="styleClass()">
        @if (label()) {
          <iv-sidebar-section-label>{{ label() }}</iv-sidebar-section-label>
        }
        <div data-testid="section-child">Section body</div>
      </iv-sidebar-section>
    </iv-sidebar>
  `,
})
class SidebarSectionHostComponent {
  readonly collapsed = signal<boolean>(false);
  readonly label = signal<string>('Workspace');
  readonly styleClass = signal<string>('custom-section');
}

describe('IvSidebarSectionComponent', () => {
  let hostFixture: ComponentFixture<SidebarSectionHostComponent>;
  let hostComponent: SidebarSectionHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarSectionHostComponent, IvSidebarComponent, IvSidebarSectionComponent],
    }).compileComponents();

    hostFixture = TestBed.createComponent(SidebarSectionHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders label and projected content when parent sidebar is expanded', () => {
    const sectionHost = (hostFixture.nativeElement as HTMLElement).querySelector(
      'iv-sidebar-section',
    );
    expect(sectionHost?.classList.contains('custom-section')).toBe(true);

    const labelElement = sectionHost?.querySelector('.iv-sidebar-section__label');
    expect(labelElement?.textContent?.trim()).toBe('Workspace');

    const child = sectionHost?.querySelector('[data-testid="section-child"]');
    expect(child?.textContent).toContain('Section body');
  });

  it('hides label when parent sidebar is collapsed', () => {
    hostComponent.collapsed.set(true);
    hostFixture.detectChanges();

    const labelElement = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-sidebar-section__label',
    );
    expect(labelElement).toBeNull();
  });

  it('omits label when label content is empty', () => {
    hostComponent.label.set('');
    hostFixture.detectChanges();

    const labelElement = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-sidebar-section__label',
    );
    expect(labelElement).toBeNull();
  });
});
