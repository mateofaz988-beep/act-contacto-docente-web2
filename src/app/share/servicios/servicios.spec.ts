import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Services } from './servicios'; // <--- Aquí estaba el error, ahora importamos 'Services'

describe('Services', () => {
  let component: Services;
  let fixture: ComponentFixture<Services>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Services] // <--- Actualizamos aquí también
    })
    .compileComponents();

    fixture = TestBed.createComponent(Services);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});