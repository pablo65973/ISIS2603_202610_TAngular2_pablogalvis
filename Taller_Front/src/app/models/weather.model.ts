export interface Weather {
  current: {
    temp_c: number;
    humidity: number;
    condition: {
      text: string;
    };
  };
  location: {
    name: string;
    country: string;
  };
}

export interface WeatherDetail {
  temp_c: number;
  condition: string;
  humidity: number;
}
