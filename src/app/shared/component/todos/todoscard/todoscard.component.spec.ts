import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoscardComponent } from './todoscard.component';

describe('TodoscardComponent', () => {
  let component: TodoscardComponent;
  let fixture: ComponentFixture<TodoscardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoscardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoscardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
