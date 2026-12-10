import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminGameEdit } from './admin-game-edit';

describe('AdminGameEdit', () => {
  let component: AdminGameEdit;
  let fixture: ComponentFixture<AdminGameEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminGameEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminGameEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
