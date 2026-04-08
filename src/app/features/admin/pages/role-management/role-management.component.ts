import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-role-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role-management.component.html',
  styleUrl: './role-management.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleManagementComponent {
  // TODO: Implement role management functionality
}