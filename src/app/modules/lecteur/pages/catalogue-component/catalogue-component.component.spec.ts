import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogueComponentComponent } from './catalogue-component.component';

describe('CatalogueComponentComponent', () => {
  let component: CatalogueComponentComponent;
  let fixture: ComponentFixture<CatalogueComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogueComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CatalogueComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
