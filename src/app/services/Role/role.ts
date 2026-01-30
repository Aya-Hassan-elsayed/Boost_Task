import { Injectable,signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Role {
  
  selectedRole = signal<string | null>(null);

  setRole(role: string) {
    this.selectedRole.set(role);
  }
   getRole() {
    return this.selectedRole();
  }

  hasRole() {
    return this.selectedRole() !== null;
  }

}
