import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Topalbums } from './topalbums';

describe('Topalbums', () => {
  let component: Topalbums;
  let fixture: ComponentFixture<Topalbums>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Topalbums]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Topalbums);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
