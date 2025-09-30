import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Columnchart } from './columnchart';

describe('Columnchart', () => {
  let component: Columnchart;
  let fixture: ComponentFixture<Columnchart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Columnchart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Columnchart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
