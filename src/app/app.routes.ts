import { Routes } from '@angular/router';
import { MyLeaveHistory } from './employee/my-leave-history/my-leave-history';
import { ApplyLeave } from './employee/apply-leave/apply-leave';

import { Login } from './auth/login/login';

import { Dashboard } from './manager/dashboard/dashboard';
import { Dashboard as EmployeeDashboard } from './employee/dashboard/dashboard';

import { AddEmployee } from './manager/add-employee/add-employee';
import { UpdateEmployee } from './manager/update-employee/update-employee';
import { ManageLeaves } from './manager/manage-leaves/manage-leaves';
import { MyProfile } from './employee/my-profile/my-profile';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'manager-dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },

  {
    path: 'employee-dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard]
  },

  {
    path: 'add-employee',
    component: AddEmployee,
    canActivate: [authGuard]
  },

  {
    path: 'update-employee/:id',
    component: UpdateEmployee,
    canActivate: [authGuard]
  },

  {
    path: 'manage-leaves',
    component: ManageLeaves,
    canActivate: [authGuard]
  },

  {
    path: 'my-profile',
    component: MyProfile,
    canActivate: [authGuard]
  },
  {
  path: 'apply-leave',
  component: ApplyLeave,
  canActivate: [authGuard]
},
{
  path: 'my-leave-history',
  component: MyLeaveHistory,
  canActivate: [authGuard]
},

  {
    path: '**',
    redirectTo: ''
  }

];