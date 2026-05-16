import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const isWeatherApi = req.url.includes('weatherapi.com');
      let errorMessage = 'Error en la solicitud. Intenta más tarde.';

      if (error.status === 0) {
        errorMessage = isWeatherApi
          ? 'No fue posible conectar con WeatherAPI.'
          : 'No fue posible conectar. Revisa tu internet.';
      } else if (error.status >= 400 && error.status < 500) {
        if (isWeatherApi) {
          if (error.status === 401) {
            errorMessage = 'Error en la clave de WeatherAPI.';
          } else if (error.status === 403) {
            errorMessage = 'Error de acceso a WeatherAPI.';
          } else {
            errorMessage = 'Error al consultar WeatherAPI.';
          }
        } else {
          errorMessage = `Error ${error.status}: ${error.error?.message || 'Solicitud inválida'}`;
        }
      } else if (error.status >= 500) {
        errorMessage = isWeatherApi
          ? 'Error al consultar WeatherAPI.'
          : 'Error del servidor. Intenta más tarde.';
      }

      toastr.error(errorMessage, 'Error');
      return throwError(() => error);
    })
  );
};
