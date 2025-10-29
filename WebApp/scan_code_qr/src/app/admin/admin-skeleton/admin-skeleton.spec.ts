import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminSkeleton } from './admin-skeleton';

describe('AdminSkeleton', () => {
  let component: AdminSkeleton;
  let fixture: ComponentFixture<AdminSkeleton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSkeleton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminSkeleton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
