import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewReleaseSongs } from './new-release-songs';

describe('NewReleaseSongs', () => {
  let component: NewReleaseSongs;
  let fixture: ComponentFixture<NewReleaseSongs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewReleaseSongs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewReleaseSongs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
