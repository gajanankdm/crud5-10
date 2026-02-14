import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosdashComponent } from './todosdash.component';

describe('TodosdashComponent', () => {
  let component: TodosdashComponent;
  let fixture: ComponentFixture<TodosdashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodosdashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodosdashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
