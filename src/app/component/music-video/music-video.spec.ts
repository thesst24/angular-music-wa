import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusicVideo } from './music-video';

describe('MusicVideo', () => {
  let component: MusicVideo;
  let fixture: ComponentFixture<MusicVideo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicVideo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MusicVideo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
