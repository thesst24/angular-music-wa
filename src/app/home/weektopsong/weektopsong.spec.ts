import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Weektopsong } from './weektopsong';

describe('Weektopsong', () => {
  let component: Weektopsong;
  let fixture: ComponentFixture<Weektopsong>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Weektopsong]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Weektopsong);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
