import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusicGenres } from './music-genres';

describe('MusicGenres', () => {
  let component: MusicGenres;
  let fixture: ComponentFixture<MusicGenres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicGenres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MusicGenres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
