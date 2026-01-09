import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quiz3 } from './quiz3';

describe('Quiz3', () => {
  let component: Quiz3;
  let fixture: ComponentFixture<Quiz3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quiz3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quiz3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
