import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularArtists } from './popular-artists';

describe('PopularArtists', () => {
  let component: PopularArtists;
  let fixture: ComponentFixture<PopularArtists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularArtists]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularArtists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
