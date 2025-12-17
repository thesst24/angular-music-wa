import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newsongs } from './newsongs';

describe('Newsongs', () => {
  let component: Newsongs;
  let fixture: ComponentFixture<Newsongs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newsongs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Newsongs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
