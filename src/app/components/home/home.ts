import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { Role } from '../../services/Role/role';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CardModule,
    AutoCompleteModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {

roles = [
    { label: 'Admin', value: 'admin' },
    { label: 'Instructor', value: 'instructor' },
    { label: 'User', value: 'user' },
    { label: 'Manager', value: 'manager' },
  ];

  filteredRoles: any[] = [];
  selectedRole: any = null;

  constructor(
    private roleService: Role,
    private router: Router
  ) {}

  searchRole(event: any) {
    const query = event.query.toLowerCase();
    this.filteredRoles = this.roles.filter(r =>
      r.label.toLowerCase().includes(query)
    );
  }

  continue() {
    this.roleService.setRole(this.selectedRole);
    this.router.navigate(['/data']);
  }


  }



