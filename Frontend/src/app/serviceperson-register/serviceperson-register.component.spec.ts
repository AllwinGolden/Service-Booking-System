import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicepersonRegisterComponent } from './serviceperson-register.component';

describe('ServicepersonRegisterComponent', () => {
  let component: ServicepersonRegisterComponent;
  let fixture: ComponentFixture<ServicepersonRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicepersonRegisterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicepersonRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
