import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Headerdiscover } from './headerdiscover';

describe('Headerdiscover', () => {
  let component: Headerdiscover;
  let fixture: ComponentFixture<Headerdiscover>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Headerdiscover]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Headerdiscover);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
