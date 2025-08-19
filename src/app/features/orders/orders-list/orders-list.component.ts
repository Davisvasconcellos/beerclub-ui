import { Component, OnInit } from '@angular/core';
import { OrdersService } from '../../../shared/services/orders.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Order {
  id: number;
  user_id: number;
  store_id: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  payment_method: 'pix' | 'cash' | 'card';
  payment_status: 'pending' | 'paid' | 'failed';
  created_at: string;
  updated_at: string;
  user?: any;
  store?: any;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  total_price: number;
  notes?: string;
  product?: any;
}

@Component({
  selector: 'app-orders-list',
  templateUrl: './orders-list.component.html',
  styleUrls: ['./orders-list.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class OrdersListComponent implements OnInit {
  orders: Order[] = [];
  loading = false;
  error = '';
  
  // Filtros
  statusFilter = '';
  paymentFilter = '';
  dateFilter = '';
  
  // Paginação
  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;

  constructor(private ordersService: OrdersService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.error = '';

    const filters = {
      status: this.statusFilter,
      payment_status: this.paymentFilter,
      date: this.dateFilter,
      page: this.currentPage,
      limit: this.itemsPerPage
    };

    this.ordersService.getOrders(filters).subscribe({
      next: (response) => {
        this.orders = response.orders || [];
        this.totalItems = response.total || 0;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Erro ao carregar pedidos';
        this.loading = false;
        console.error('Error loading orders:', error);
      }
    });
  }

  updateOrderStatus(orderId: number, status: string): void {
    this.ordersService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.loadOrders(); // Recarregar lista
      },
      error: (error) => {
        console.error('Error updating order status:', error);
      }
    });
  }

  getStatusBadgeClass(status: string): string {
    const statusClasses = {
      'pending': 'badge-warning',
      'preparing': 'badge-info',
      'ready': 'badge-primary',
      'delivered': 'badge-success',
      'cancelled': 'badge-danger'
    };
    return statusClasses[status as keyof typeof statusClasses] || 'badge-secondary';
  }

  getPaymentStatusBadgeClass(status: string): string {
    const statusClasses = {
      'pending': 'badge-warning',
      'paid': 'badge-success',
      'failed': 'badge-danger'
    };
    return statusClasses[status as keyof typeof statusClasses] || 'badge-secondary';
  }

  getStatusText(status: string): string {
    const statusTexts = {
      'pending': 'Pendente',
      'preparing': 'Preparando',
      'ready': 'Pronto',
      'delivered': 'Entregue',
      'cancelled': 'Cancelado'
    };
    return statusTexts[status as keyof typeof statusTexts] || status;
  }

  getPaymentStatusText(status: string): string {
    const statusTexts = {
      'pending': 'Pendente',
      'paid': 'Pago',
      'failed': 'Falhou'
    };
    return statusTexts[status as keyof typeof statusTexts] || status;
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadOrders();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadOrders();
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  get pages(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }
} 