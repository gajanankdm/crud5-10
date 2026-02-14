import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlbumsformComponent } from './albumsform.component';

describe('AlbumsformComponent', () => {
  let component: AlbumsformComponent;
  let fixture: ComponentFixture<AlbumsformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlbumsformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlbumsformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
