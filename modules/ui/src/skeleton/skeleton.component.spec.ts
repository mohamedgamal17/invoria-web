import { TestBed } from '@angular/core/testing';
import { IvSkeletonComponent } from './skeleton.component';

describe('IvSkeletonComponent', () => {
  it('renders multiple text lines with tapered last line', () => {
    const fixture = TestBed.createComponent(IvSkeletonComponent);
    fixture.componentRef.setInput('variant', 'text');
    fixture.componentRef.setInput('lines', 3);
    fixture.detectChanges();

    const lines = fixture.nativeElement.querySelectorAll('.iv-skeleton--text') as NodeListOf<HTMLElement>;
    expect(lines.length).toBe(3);
    expect(lines[0].style.width).toBe('100%');
    expect(lines[2].style.width).toBe('68%');
  });

  it('renders circle skeleton with matching default dimensions', () => {
    const fixture = TestBed.createComponent(IvSkeletonComponent);
    fixture.componentRef.setInput('variant', 'circle');
    fixture.componentRef.setInput('width', '3rem');
    fixture.detectChanges();

    const circle = fixture.nativeElement.querySelector('.iv-skeleton--circle') as HTMLElement;
    expect(circle.style.width).toBe('3rem');
    expect(circle.style.height).toBe('3rem');
  });
});
