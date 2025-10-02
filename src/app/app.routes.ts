import { Routes } from '@angular/router';

import { MainLayout } from './shared/main-layout/main-layout';
import { MainPage } from './main-page/main-page';
import { ProductPage } from './product-page/product-page';
import { CartPage } from './cart-page/cart-page';


export const routes: Routes = [
    {
        path: "", component: MainLayout, children: [
            {path: "", component: MainPage},
            {path: "product/:id", component: ProductPage},
            {path: "cart", component: CartPage}
        ]
    },
    {
        path: "admin", 
        loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes)
    }
];
