import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CityListComponent } from './components/city-list/city-list.component';
import { WeatherConfigService } from './services/weather-config.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, CityListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'WeatherAndes';
  apiKey = '';

  private weatherConfig = inject(WeatherConfigService);

  constructor() {
    this.apiKey = this.weatherConfig.apiKey;
  }

  get hasValidKey(): boolean {
    return this.weatherConfig.hasValidApiKey();
  }

  saveApiKey(): void {
    this.weatherConfig.setApiKey(this.apiKey);
  }
}
