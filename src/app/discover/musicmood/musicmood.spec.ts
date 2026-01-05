import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Musicmood } from './musicmood';

describe('Musicmood', () => {
  let component: Musicmood;
  let fixture: ComponentFixture<Musicmood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Musicmood]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Musicmood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
