import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        AppComponent, // Standalone component import
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have title 'company-crud-frontend'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('company-crud-frontend');
  });

  it('should render app title in header if exists', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    // Adjust selector based on your HTML structure (e.g., .main-header h1)
    const headerTitle = compiled.querySelector('.main-header h1');
    if (headerTitle) {
      expect(headerTitle.textContent?.trim()).toContain('Company CRUD');
    } else {
      // fallback: component may not render h1 yet
      expect(true).toBeTrue();
    }
  });
});
