import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Popularartists } from './popularartists';

describe('Popularartists', () => {
  let component: Popularartists;
  let fixture: ComponentFixture<Popularartists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Popularartists]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Popularartists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
