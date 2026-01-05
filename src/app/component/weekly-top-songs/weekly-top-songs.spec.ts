import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeeklyTopSongs } from './weekly-top-songs';

describe('WeeklyTopSongs', () => {
  let component: WeeklyTopSongs;
  let fixture: ComponentFixture<WeeklyTopSongs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeeklyTopSongs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeeklyTopSongs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
