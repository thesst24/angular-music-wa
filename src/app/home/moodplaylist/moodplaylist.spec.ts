import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Moodplaylist } from './moodplaylist';

describe('Moodplaylist', () => {
  let component: Moodplaylist;
  let fixture: ComponentFixture<Moodplaylist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Moodplaylist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Moodplaylist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
