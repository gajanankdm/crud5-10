import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlbumsdashComponent } from './albumsdash.component';

describe('AlbumsdashComponent', () => {
  let component: AlbumsdashComponent;
  let fixture: ComponentFixture<AlbumsdashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlbumsdashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlbumsdashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
