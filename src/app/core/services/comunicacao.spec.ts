import { TestBed } from '@angular/core/testing';
import { Comunicacao } from './comunicacao';

describe('Comunicacao', () => {
  let service: Comunicacao;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Comunicacao);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
