import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CochesDestacados } from './coches-destacados';

describe('CochesDestacados', () => {
  let component: CochesDestacados;
  let fixture: ComponentFixture<CochesDestacados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CochesDestacados],
    }).compileComponents();

    fixture = TestBed.createComponent(CochesDestacados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
