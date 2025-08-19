import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { DeliveryComponent } from './delivery/delivery.component';

const routes: Routes = [
  { path: '', component: DeliveryComponent }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    DeliveryComponent // Importar o componente standalone
  ],
  exports: [DeliveryComponent] // Exportar, se necessário
})
export class DeliveryModule { }