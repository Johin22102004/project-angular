import { Routes } from '@angular/router';
 
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { EmployeeComponent } from './pages/employee/employee';
import { ApplicationComponent } from './pages/application/application';
import { TaskComponent } from './pages/task/task';
import { ReportComponent } from './pages/report/report';
import { ResetPassword } from './pages/reset-password/reset-password';
import { ApplicationsComponent } from './pages/applications/applications';
import { TasksComponent } from './pages/tasks/tasks';
 
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
 
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
 
  { path: 'employee', component: EmployeeComponent },
  { path: 'application', component: ApplicationComponent },
  { path: 'applications', component: ApplicationsComponent },
  { path: 'task', component: TaskComponent },
  { path: 'tasks', component: TasksComponent },
  { path: 'report', component: ReportComponent },
  { path: 'reset-password', component: ResetPassword },
];
 
