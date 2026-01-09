import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Option3 } from './option3';

describe('Option3', () => {
  let component: Option3;
  let fixture: ComponentFixture<Option3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Option3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Option3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
