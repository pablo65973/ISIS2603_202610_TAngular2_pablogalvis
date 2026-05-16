import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { WeatherConfigService } from './weather-config.service';
import { Weather } from '../models/weather.model';

interface WeatherApiResponse {
  location: {
    name: string;
    country: string;
  };
  current: {
    temp_c: number;
    humidity: number;
    condition: {
      text: string;
    };
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);
  private config = inject(WeatherConfigService);
  private weatherApiUrl = 'https://api.weatherapi.com/v1';

  getWeather(cityName: string): Observable<Weather> {
    const url = `${this.weatherApiUrl}/current.json?key=${this.config.apiKey}&q=${encodeURIComponent(cityName)}`;
    return this.http.get<WeatherApiResponse>(url).pipe(
      map((res) => ({
        location: {
          name: res.location.name,
          country: res.location.country
        },
        current: {
          temp_c: res.current.temp_c,
          condition: {
            text: res.current.condition.text
          },
          humidity: res.current.humidity
        }
      }))
    );
  }

  hasValidApiKey(): boolean {
    return this.config.hasValidApiKey();
  }
}
