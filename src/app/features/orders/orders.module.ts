import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { OrdersListComponent } from './orders-list/orders-list.component';

const routes: Routes = [
  { path: '', component: OrdersListComponent },
  { path: 'list', component: OrdersListComponent }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    OrdersListComponent // Importar o componente standalone
  ],
  exports: [OrdersListComponent] // Exportar, se necessário
})
export class OrdersModule { }