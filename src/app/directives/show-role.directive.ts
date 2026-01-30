import { Directive, Input, ElementRef, effect } from '@angular/core';
import { Role } from '../services/Role/role';

@Directive({
  selector: '[appShowRole]'
})
export class ShowRoleDirective {
  @Input('appShowRole') rolesToShow: string | string[] = [];

  constructor(private el: ElementRef, private roleService: Role) {
    effect(() => {
      const currentRole = this.roleService.selectedRole();
      const show = Array.isArray(this.rolesToShow)
        ? this.rolesToShow.includes(currentRole!)
        : this.rolesToShow === currentRole;
      this.el.nativeElement.style.display = show ? 'block' : 'none';
    });
  }
}
