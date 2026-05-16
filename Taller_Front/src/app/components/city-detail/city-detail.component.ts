import { Component, Input, OnChanges, OnDestroy, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { City } from '../../models/city.model';
import { WeatherRecord } from '../../models/weather-record.model';
import { WeatherRecordService } from '../../services/weather-record.service';
import { WeatherService } from '../../services/weather.service';
import { WeatherConfigService } from '../../services/weather-config.service';
import { Weather, WeatherDetail } from '../../models/weather.model';

@Component({
  selector: 'app-city-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './city-detail.component.html'
})
export class CityDetailComponent implements OnChanges, OnDestroy {
  private weatherRecordService = inject(WeatherRecordService);
  private weatherService = inject(WeatherService);
  private weatherConfig = inject(WeatherConfigService);
  private configSubscription: Subscription;

  @Input() city!: City;

  weatherRecords: WeatherRecord[] = [];
  currentWeather: WeatherDetail | null = null;
  isLoadingWeather = false;
  isLoadingRecords = false;
  isSavingRecord = false;
  weatherError: string | null = null;

  constructor() {
    this.configSubscription = this.weatherConfig.apiKey$.subscribe(() => {
      if (this.city) {
        this.loadCurrentWeather();
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['city'] && this.city) {
      this.loadWeatherRecords();
      this.loadCurrentWeather();
    }
  }

  ngOnDestroy(): void {
    this.configSubscription.unsubscribe();
  }

  loadWeatherRecords(): void {
    this.isLoadingRecords = true;
    this.weatherRecordService.getRecords(this.city.id).subscribe({
      next: (records) => {
        this.weatherRecords = records;
        this.isLoadingRecords = false;
      },
      error: () => {
        this.isLoadingRecords = false;
      }
    });
  }

  loadCurrentWeather(): void {
    if (!this.weatherService.hasValidApiKey()) {
      this.currentWeather = null;
      this.weatherError = 'Ingresa una clave de WeatherAPI para consultar el clima.';
      this.isLoadingWeather = false;
      return;
    }

    this.isLoadingWeather = true;
    this.weatherError = null;
    
    this.weatherService.getWeather(this.city.name).subscribe({
      next: (weather: Weather) => {
        this.currentWeather = {
          temp_c: weather.current.temp_c,
          condition: weather.current.condition.text,
          humidity: weather.current.humidity
        };
        this.isLoadingWeather = false;
      },
      error: () => {
        this.currentWeather = null;
        this.isLoadingWeather = false;
        this.weatherError = 'No se pudo cargar el clima. Intenta más tarde.';
      }
    });
  }

  saveWeather(): void {
    if (!this.currentWeather) {
      return;
    }

    this.isSavingRecord = true;
    
    this.weatherRecordService.saveRecord(this.city.id, {
      tempC: this.currentWeather.temp_c,
      condition: this.currentWeather.condition,
      humidity: this.currentWeather.humidity
    }).subscribe({
      next: () => {
        this.isSavingRecord = false;
        this.loadWeatherRecords();
      },
      error: () => {
        this.isSavingRecord = false;
      }
    });
  }
}
