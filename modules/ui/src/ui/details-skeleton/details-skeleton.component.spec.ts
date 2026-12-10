import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailsSkeletonComponent } from './details-skeleton.component';

describe('DetailsSkeletonComponent', () => {
  let fixture: ComponentFixture<DetailsSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsSkeletonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsSkeletonComponent);
    fixture.detectChanges();
  });

  it('renders an iv-card containing header, 3 metric tile skeletons, and footer line', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-card')).not.toBeNull();
    expect(element.querySelectorAll('.iv-skeleton-block').length).toBe(6);
  });
});
