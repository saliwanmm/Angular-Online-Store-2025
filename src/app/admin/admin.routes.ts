import { Routes } from '@angular/router';

import { AdminLayout } from './shared/admin-layout/admin-layout';
import { LoginPage } from './login-page/login-page';
import { Dashboard } from './dashboard/dashboard';
import { AddPage } from './add-page/add-page';
import { OrdersPage } from './orders-page/orders-page';
import { EditPage } from './edit-page/edit-page';
import { authGuard } from '../shared/auth-guard';

export const adminRoutes: Routes = [
    {
        path: "", component: AdminLayout, children: [
            { path: "", redirectTo: "/admin/login", pathMatch: "full" },
            { path: "login", component: LoginPage },
            { path: "dashboard", component: Dashboard, canActivate: [authGuard] },
            { path: "add", component: AddPage, canActivate: [authGuard] },
            { path: "orders", component: OrdersPage, canActivate: [authGuard] },
            { path: "product/:id/edit", component: EditPage, canActivate: [authGuard] },
        ]
    }
];
