import { ComponentFixture, TestBed } from '@angular/core/testing';
// IMPORTANTE: Importamos el nombre correcto 'NavBarComponent'
import { NavBarComponent } from './nav-bar';

describe('NavBarComponent', () => {
  let component: NavBarComponent;
  let fixture: ComponentFixture<NavBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Agregamos el componente a la configuración
      imports: [NavBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});