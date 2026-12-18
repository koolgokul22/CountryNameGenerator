import { ComponentFixture, TestBed } from '@angular/core/testing';

import countryList from '../utils/countries';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let app: AppComponent;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    app = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('shows the heading and no country before the first click', () => {
    expect(el.querySelector('h1')?.textContent).toContain('Country Name Generator');
    expect(app.country).toBe('');
  });

  it('the country list has no blank or duplicate names', () => {
    expect(countryList.length).toBeGreaterThan(100);
    expect(countryList.every((c) => c.trim().length > 0)).toBeTrue();
    expect(new Set(countryList).size).toBe(countryList.length);
  });

  it('always picks a name from the list, never a blank', () => {
    for (let i = 0; i < 500; i++) {
      app.generate();
      expect(app.country).toBeTruthy();
      expect(countryList).toContain(app.country);
    }
  });

  it('can reach both ends of the list', () => {
    spyOn(Math, 'random').and.returnValues(0, 0.999999);

    app.generate();
    expect(app.country).toBe(countryList[0]);

    app.generate();
    expect(app.country).toBe(countryList[countryList.length - 1]);
  });

  it('shows the picked country when Generate is clicked', () => {
    spyOn(Math, 'random').and.returnValue(0);

    (el.querySelector('button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(el.querySelector('.display-1')?.textContent).toContain(countryList[0]);
  });
});
