import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialogConfig } from '@angular/material/dialog';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { MAT_TABS_CONFIG } from '@angular/material/tabs';
import { provideRouter, TitleStrategy, withRouterConfig } from '@angular/router';
import { provideHotToastConfig } from '@ngxpert/hot-toast';
import { routes } from './app.routes';
import { PageTitle } from './core/layout/page-title';
import { DEFAULT_TOAST_POSITION } from './core/notifications/models/toast.model';
import { DIALOG_WIDTHS } from './shared/utils/dialog.utils';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withRouterConfig({ canceledNavigationResolution: 'computed' })),
    { provide: TitleStrategy, useExisting: PageTitle },
    provideHttpClient(),
    provideNativeDateAdapter(),
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'outline' } },
    {
      provide: MAT_DIALOG_DEFAULT_OPTIONS,
      useValue: { ...new MatDialogConfig(), width: DIALOG_WIDTHS.standard },
    },
    { provide: MAT_TABS_CONFIG, useValue: { stretchTabs: false, animationDuration: '200ms' } },
    provideHotToastConfig({
      position: DEFAULT_TOAST_POSITION,
      stacking: 'depth',
      visibleToasts: 0,
      autoClose: false,
    }),
  ],
};
