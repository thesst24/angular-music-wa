import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopAlbums } from './top-albums';

describe('TopAlbums', () => {
  let component: TopAlbums;
  let fixture: ComponentFixture<TopAlbums>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopAlbums]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopAlbums);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
