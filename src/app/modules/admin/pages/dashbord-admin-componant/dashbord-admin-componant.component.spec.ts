import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbordAdminComponantComponent } from './dashbord-admin-componant.component';

describe('DashbordAdminComponantComponent', () => {
  let component: DashbordAdminComponantComponent;
  let fixture: ComponentFixture<DashbordAdminComponantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbordAdminComponantComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashbordAdminComponantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
