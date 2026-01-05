import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrendingSongs } from './trending-songs';

describe('TrendingSongs', () => {
  let component: TrendingSongs;
  let fixture: ComponentFixture<TrendingSongs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrendingSongs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrendingSongs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
