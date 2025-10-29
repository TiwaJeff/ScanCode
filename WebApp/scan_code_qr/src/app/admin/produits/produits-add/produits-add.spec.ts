import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitsAdd } from './produits-add';

describe('ProduitsAdd', () => {
  let component: ProduitsAdd;
  let fixture: ComponentFixture<ProduitsAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduitsAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProduitsAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
