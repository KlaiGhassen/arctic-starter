import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSugessionComponent } from './list-sugession.component';

describe('ListSugessionComponent', () => {
  let component: ListSugessionComponent;
  let fixture: ComponentFixture<ListSugessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListSugessionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSugessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
