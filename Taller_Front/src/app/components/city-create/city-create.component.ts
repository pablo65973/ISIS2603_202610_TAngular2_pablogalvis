import { Component, EventEmitter, Output, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CityService } from '../../services/city.service';
import { CountryService } from '../../services/country.service';
import { Country } from '../../models/country.model';
import { City } from '../../models/city.model';

@Component({
  selector: 'app-city-create',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './city-create.component.html'
})
export class CityCreateComponent implements OnInit {
  private cityService = inject(CityService);
  private countryService = inject(CountryService);

  @Output() cityCreated = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  countries: Country[] = [];
  cityName = '';
  selectedCountryId: number | null = null;
  isLoading = false;

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries(): void {
    this.countryService.getCountries().subscribe(countries => {
      this.countries = countries;
    });
  }

  saveCity(): void {
    if (!this.cityName.trim() || !this.selectedCountryId) {
      return;
    }

    this.isLoading = true;
    const newCity: Partial<City> = { name: this.cityName };
    
    this.cityService.createCity(this.selectedCountryId, newCity).subscribe({
      next: () => {
        this.isLoading = false;
        this.cityName = '';
        this.selectedCountryId = null;
        this.cityCreated.emit();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onCancel(): void {
    this.cityName = '';
    this.selectedCountryId = null;
    this.cancel.emit();
  }
}
