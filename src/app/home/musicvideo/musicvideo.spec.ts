import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Musicvideo } from './musicvideo';

describe('Musicvideo', () => {
  let component: Musicvideo;
  let fixture: ComponentFixture<Musicvideo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Musicvideo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Musicvideo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
