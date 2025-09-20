import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  stats = [
    {
      icon: 'fas fa-users',
      label: 'Total Employees',
      value: '1,234',
      change: '+12%',
      trend: 'up',
      color: '#4f46e5'
    },
    {
      icon: 'fas fa-briefcase',
      label: 'Active Projects',
      value: '56',
      change: '+8%',
      trend: 'up',
      color: '#10b981'
    },
    {
      icon: 'fas fa-user-clock',
      label: 'On Leave Today',
      value: '23',
      change: '-5%',
      trend: 'down',
      color: '#f59e0b'
    },
    {
      icon: 'fas fa-chart-line',
      label: 'Avg Performance',
      value: '87%',
      change: '+3%',
      trend: 'up',
      color: '#3b82f6'
    }
  ];

  recentActivities = [
    { icon: 'fas fa-user-plus', action: 'New employee onboarded', user: 'Priya Sharma', department: 'Marketing', time: '2 hours ago' },
    { icon: 'fas fa-calendar-check', action: 'Leave request approved', user: 'Rahul Verma', department: 'Engineering', time: '4 hours ago' },
    { icon: 'fas fa-award', action: 'Performance review completed', user: 'Ananya Patel', department: 'Sales', time: '6 hours ago' },
    { icon: 'fas fa-graduation-cap', action: 'Training session completed', user: 'Arjun Reddy', department: 'HR', time: '1 day ago' }
  ];

  employees = [
    { id: 'EMP001', name: 'Rajesh Kumar', position: 'Senior Developer', department: 'Engineering', status: 'Active', avatar: 'RK' },
    { id: 'EMP002', name: 'Priya Sharma', position: 'Marketing Manager', department: 'Marketing', status: 'Active', avatar: 'PS' },
    { id: 'EMP003', name: 'Aditya Singh', position: 'Product Designer', department: 'Design', status: 'On Leave', avatar: 'AS' },
    { id: 'EMP004', name: 'Neha Gupta', position: 'Sales Executive', department: 'Sales', status: 'Active', avatar: 'NG' },
    { id: 'EMP005', name: 'Vikram Mehta', position: 'HR Specialist', department: 'Human Resources', status: 'Active', avatar: 'VM' },
    { id: 'EMP006', name: 'Kavya Nair', position: 'Backend Developer', department: 'Engineering', status: 'Active', avatar: 'KN' },
    { id: 'EMP007', name: 'Rohit Joshi', position: 'UI/UX Designer', department: 'Design', status: 'Active', avatar: 'RJ' },
    { id: 'EMP008', name: 'Shruti Desai', position: 'Finance Manager', department: 'Finance', status: 'Active', avatar: 'SD' }
  ];

  chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Performance Score',
      data: [78, 82, 85, 88, 87, 89],
      borderColor: '#4f46e5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      tension: 0.4
    }]
  };

  chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  };

  constructor() { }

  ngOnInit(): void {
  }

}
