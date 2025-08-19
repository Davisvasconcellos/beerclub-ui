import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Delivery {
  id: number;
  order_id: number;
  delivery_address: string;
  delivery_status: 'pending' | 'in_progress' | 'delivered' | 'cancelled';
  estimated_time: string;
  actual_delivery_time?: string;
  delivery_fee: number;
  created_at: string;
  order?: any;
}

@Component({
  selector: 'app-delivery',
  templateUrl: './delivery.component.html',
  styleUrls: ['./delivery.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class DeliveryComponent implements OnInit {
  deliveries: Delivery[] = [];
  loading = false;
  error = '';

  constructor() {}

  ngOnInit(): void {
    this.loadDeliveries();
  }

  loadDeliveries(): void {
    this.loading = true;
    this.error = '';

    // Simular carregamento de dados
    setTimeout(() => {
      this.deliveries = [
        {
          id: 1,
          order_id: 101,
          delivery_address: 'Rua das Flores, 123 - Centro',
          delivery_status: 'pending',
          estimated_time: '30 min',
          delivery_fee: 5.00,
          created_at: '2024-01-15T14:30:00Z',
          order: {
            id: 101,
            customer_name: 'João Silva',
            total_amount: 45.50
          }
        },
        {
          id: 2,
          order_id: 102,
          delivery_address: 'Av. Principal, 456 - Jardim',
          delivery_status: 'in_progress',
          estimated_time: '25 min',
          delivery_fee: 3.50,
          created_at: '2024-01-15T14:15:00Z',
          order: {
            id: 102,
            customer_name: 'Maria Santos',
            total_amount: 32.80
          }
        }
      ];
      this.loading = false;
    }, 1000);
  }

  updateDeliveryStatus(deliveryId: number, status: string): void {
    const delivery = this.deliveries.find(d => d.id === deliveryId);
    if (delivery) {
      delivery.delivery_status = status as any;
      if (status === 'delivered') {
        delivery.actual_delivery_time = new Date().toISOString();
      }
    }
  }

  getStatusBadgeClass(status: string): string {
    const statusClasses = {
      'pending': 'badge-warning',
      'in_progress': 'badge-info',
      'delivered': 'badge-success',
      'cancelled': 'badge-danger'
    };
    return statusClasses[status as keyof typeof statusClasses] || 'badge-secondary';
  }

  getStatusText(status: string): string {
    const statusTexts = {
      'pending': 'Pendente',
      'in_progress': 'Em Andamento',
      'delivered': 'Entregue',
      'cancelled': 'Cancelado'
    };
    return statusTexts[status as keyof typeof statusTexts] || status;
  }

  getPendingCount(): number {
    return this.deliveries.filter(d => d.delivery_status === 'pending').length;
  }

  getInProgressCount(): number {
    return this.deliveries.filter(d => d.delivery_status === 'in_progress').length;
  }

  getDeliveredCount(): number {
    return this.deliveries.filter(d => d.delivery_status === 'delivered').length;
  }

  getCancelledCount(): number {
    return this.deliveries.filter(d => d.delivery_status === 'cancelled').length;
  }
} 