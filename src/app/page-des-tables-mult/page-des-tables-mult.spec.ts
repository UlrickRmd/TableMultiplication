import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageDesTablesMult } from './page-des-tables-mult';

describe('PageDesTablesMult', () => {
  let component: PageDesTablesMult;
  let fixture: ComponentFixture<PageDesTablesMult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageDesTablesMult],
    }).compileComponents();

    fixture = TestBed.createComponent(PageDesTablesMult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
