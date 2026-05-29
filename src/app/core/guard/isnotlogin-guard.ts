import { CanActivateFn } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { inject } from '@angular/core';

export const isnotloginGuard: CanActivateFn = (route, state) => {
  const authS = inject(AuthService);
  return authS.token() ? false : true;
};
