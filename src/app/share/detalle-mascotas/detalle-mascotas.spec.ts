import { ComponentFixture, TestBed } from '@angular/core/testing';

// CORRECCIÓN: Importamos el nombre real de la clase
import { DetalleMascotaComponent } from './detalle-mascotas'; 

describe('DetalleMascotaComponent', () => {
  let component: DetalleMascotaComponent;
  let fixture: ComponentFixture<DetalleMascotaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleMascotaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalleMascotaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});