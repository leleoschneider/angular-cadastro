import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltraUsuariosComponent } from './filtra-usuarios.component';

describe('FiltraUsuariosComponent', () => {
  let component: FiltraUsuariosComponent;
  let fixture: ComponentFixture<FiltraUsuariosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltraUsuariosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltraUsuariosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
