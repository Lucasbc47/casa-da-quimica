import { ComponentFixture, TestBed } from '@angular/core/testing';
import { providersDeTeste } from '../../shared/testing';
import { Busca } from './busca';

describe('Busca', () => {
  let component: Busca;
  let fixture: ComponentFixture<Busca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Busca],
      providers: providersDeTeste,
    }).compileComponents();

    fixture = TestBed.createComponent(Busca);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
