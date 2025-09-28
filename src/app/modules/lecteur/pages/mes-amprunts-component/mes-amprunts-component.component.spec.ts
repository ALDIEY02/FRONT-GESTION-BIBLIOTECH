import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MesAmpruntsComponentComponent } from './mes-amprunts-component.component';

describe('MesAmpruntsComponentComponent', () => {
  let component: MesAmpruntsComponentComponent;
  let fixture: ComponentFixture<MesAmpruntsComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesAmpruntsComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MesAmpruntsComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
