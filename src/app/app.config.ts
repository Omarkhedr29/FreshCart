import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideRouter(routes,
      withInMemoryScrolling({
        scrollPositionRestoration:'enabled',
        anchorScrolling: 'enabled',
      }),
      // withHashLocation()
    ),
    provideHttpClient(withFetch()),
    provideToastr({
      progressBar: true,
      timeOut: 5000,
      closeButton: true,
    }),
  ]
};
