import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Trendingsongs } from './trendingsongs';

describe('Trendingsongs', () => {
  let component: Trendingsongs;
  let fixture: ComponentFixture<Trendingsongs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trendingsongs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Trendingsongs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
