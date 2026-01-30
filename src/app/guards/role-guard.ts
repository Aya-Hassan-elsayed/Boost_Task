import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../services/Role/role';

export const roleGuard: CanActivateFn = (route, state) => {
  const roleService=inject(Role)
  const router=inject(Router)
  if (roleService.hasRole()) {
    return true;
  }

  router.navigate(['/']);
  return false;
};
