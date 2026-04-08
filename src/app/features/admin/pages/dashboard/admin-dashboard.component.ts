import { Component, signal, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface UserStats {
  total: number;
  active: number;
  inactive: number;
}

interface ProjectStatus {
  name: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
}

interface RecentActivity {
  id: number;
  user: string;
  action: string;
  timestamp: Date;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminDashboardComponent {
  // Mock data - in real app, this would come from services
  userStats = signal<UserStats>({
    total: 1250,
    active: 980,
    inactive: 270,
  });

  projectStatuses = signal<ProjectStatus[]>([
    { name: 'Project Alpha', status: 'active', progress: 75 },
    { name: 'Project Beta', status: 'completed', progress: 100 },
    { name: 'Project Gamma', status: 'on-hold', progress: 30 },
    { name: 'Project Delta', status: 'active', progress: 60 },
  ]);

  recentActivities = signal<RecentActivity[]>([
    { id: 1, user: 'John Doe', action: 'Created new project', timestamp: new Date('2024-01-15T10:30:00') },
    { id: 2, user: 'Jane Smith', action: 'Updated user role', timestamp: new Date('2024-01-15T09:45:00') },
    { id: 3, user: 'Bob Johnson', action: 'Completed task', timestamp: new Date('2024-01-15T08:20:00') },
    { id: 4, user: 'Alice Brown', action: 'Logged in', timestamp: new Date('2024-01-15T07:15:00') },
  ]);

  // Computed signals for derived data
  activeProjects = computed(() =>
    this.projectStatuses().filter(p => p.status === 'active').length
  );

  completedProjects = computed(() =>
    this.projectStatuses().filter(p => p.status === 'completed').length
  );

  getStatusClass(status: string): string {
    switch (status) {
      case 'active': return 'status-active';
      case 'completed': return 'status-completed';
      case 'on-hold': return 'status-on-hold';
      default: return '';
    }
  }

  getProgressBarWidth(progress: number): string {
    return `${progress}%`;
  }

  private router = inject(Router);

  navigateToUserManagement(): void {
    this.router.navigate(['/admin/user-management']);
  }

  navigateToRoleManagement(): void {
    this.router.navigate(['/admin/role-management']);
  }

  navigateToSystemSettings(): void {
    // TODO: Implement system settings route
    console.log('Navigate to system settings');
  }

  navigateToReports(): void {
    // TODO: Implement reports route
    console.log('Navigate to reports');
  }
}