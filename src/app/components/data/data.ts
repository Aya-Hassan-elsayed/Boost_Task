import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Role } from '../../services/Role/role';
import { ApiData } from '../../services/Data/api-data';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-data',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule],
  templateUrl: './data.html',
})

export class Data implements OnInit {
  data = signal<any[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(
    public roleService: Role,
    private dataService: ApiData,
    private router: Router
  ) {}

  ngOnInit() {
    const role = this.roleService.selectedRole();
    if (!role) return;

    this.loading.set(true);
    this.error.set(null);

    this.dataService.getData(role).subscribe({
      next: (res: any) => {
        this.data.set(res.users || res.posts || res.todos || res.products || res);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load data');
        this.loading.set(false);
      }
    });
  }

  logout() {
    this.roleService.selectedRole.set(null);
    this.router.navigate(['/home']);
  }

  objectKeys(obj: any) {
    return obj ? Object.keys(obj) : [];
  }

  showLoading() { return this.loading(); }
  showError() { return this.error() !== null; }

  tableKeys(): string[] {
    if (this.data().length === 0) return [];
    return Object.keys(this.data()[0]);
  }
}
