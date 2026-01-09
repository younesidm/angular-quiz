import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Question3 } from './question3';

describe('Question3', () => {
  let component: Question3;
  let fixture: ComponentFixture<Question3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Question3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Question3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
