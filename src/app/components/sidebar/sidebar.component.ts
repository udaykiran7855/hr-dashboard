import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  isCollapsed = false;

  menuItems = [
    { icon: 'fas fa-tachometer-alt', label: 'Dashboard', route: '/dashboard', active: true },
    { icon: 'fas fa-users', label: 'Employees', route: '/employees', active: false },
    { icon: 'fas fa-briefcase', label: 'Departments', route: '/departments', active: false },
    { icon: 'fas fa-calendar-alt', label: 'Attendance', route: '/attendance', active: false },
    { icon: 'fas fa-money-bill-wave', label: 'Payroll', route: '/payroll', active: false },
    { icon: 'fas fa-user-clock', label: 'Leave Management', route: '/leave', active: false },
    { icon: 'fas fa-chart-line', label: 'Performance', route: '/performance', active: false },
    { icon: 'fas fa-graduation-cap', label: 'Training', route: '/training', active: false },
    { icon: 'fas fa-cog', label: 'Settings', route: '/settings', active: false }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
    // Update CSS custom property to trigger main content layout change
    document.documentElement.style.setProperty(
      '--sidebar-width',
      this.isCollapsed ? '80px' : '280px'
    );
  }

  selectMenuItem(item: any): void {
    this.menuItems.forEach(menuItem => menuItem.active = false);
    item.active = true;
  }
}
