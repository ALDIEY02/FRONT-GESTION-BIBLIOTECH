import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LecteurComponentComponent } from './lecteur-component.component';

describe('LecteurComponentComponent', () => {
  let component: LecteurComponentComponent;
  let fixture: ComponentFixture<LecteurComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LecteurComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LecteurComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
