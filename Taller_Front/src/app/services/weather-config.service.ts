import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherConfigService {
  private readonly storageKey = 'weatherApiKey';
  private apiKeySubject = new BehaviorSubject<string>(this.loadApiKey());

  apiKey$ = this.apiKeySubject.asObservable();

  get apiKey(): string {
    return this.apiKeySubject.value;
  }

  setApiKey(value: string): void {
    const key = value?.trim() ?? '';
    localStorage.setItem(this.storageKey, key);
    this.apiKeySubject.next(key);
  }

  hasValidApiKey(): boolean {
    const key = this.apiKey?.trim();
    return !!key && key !== 'TU_API_KEY_AQUI';
  }

  private loadApiKey(): string {
    const storedKey = localStorage.getItem(this.storageKey);
    if (storedKey && storedKey.trim().length > 0) {
      return storedKey.trim();
    }
    if (environment.weatherApiKey && environment.weatherApiKey !== 'TU_API_KEY_AQUI') {
      return environment.weatherApiKey.trim();
    }
    return '';
  }
}
