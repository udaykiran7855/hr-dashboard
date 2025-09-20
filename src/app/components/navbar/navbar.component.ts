import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  searchQuery = '';
  showNotifications = false;
  showUserMenu = false;
  isMobileMenuOpen = false;

  notifications = [
    { icon: 'fas fa-user-plus', message: 'New employee onboarded', time: '2 min ago', unread: true },
    { icon: 'fas fa-calendar-check', message: 'Leave request approved', time: '1 hour ago', unread: true },
    { icon: 'fas fa-chart-line', message: 'Monthly report ready', time: '3 hours ago', unread: false },
    { icon: 'fas fa-exclamation-triangle', message: 'Attendance anomaly detected', time: '5 hours ago', unread: false }
  ];

  unreadCount = 2;

  constructor() { }

  ngOnInit(): void {
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showUserMenu = false;
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    this.showNotifications = false;
  }

  markAllAsRead(): void {
    this.notifications.forEach(n => n.unread = false);
    this.unreadCount = 0;
  }

  logout(): void {
    console.log('Logging out...');
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.classList.toggle('mobile-open');
    }
  }
}
