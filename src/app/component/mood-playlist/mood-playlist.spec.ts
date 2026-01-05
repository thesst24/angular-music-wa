import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoodPlaylist } from './mood-playlist';

describe('MoodPlaylist', () => {
  let component: MoodPlaylist;
  let fixture: ComponentFixture<MoodPlaylist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoodPlaylist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoodPlaylist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
