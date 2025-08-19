import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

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

export interface OrderFilters {
  status?: string;
  payment_status?: string;
  date?: string;
  page?: number;
  limit?: number;
}

export interface OrdersResponse {
  orders: Order[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private readonly API_URL = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  getOrders(filters: OrderFilters = {}): Observable<OrdersResponse> {
    let params = new HttpParams();
    
    Object.keys(filters).forEach(key => {
      const value = filters[key as keyof OrderFilters];
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value.toString());
      }
    });

    return this.http.get<OrdersResponse>(this.API_URL, { params });
  }

  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.API_URL}/${id}`);
  }

  createOrder(orderData: Partial<Order>): Observable<Order> {
    return this.http.post<Order>(this.API_URL, orderData);
  }

  updateOrder(id: number, orderData: Partial<Order>): Observable<Order> {
    return this.http.put<Order>(`${this.API_URL}/${id}`, orderData);
  }

  updateOrderStatus(id: number, status: string): Observable<Order> {
    return this.http.patch<Order>(`${this.API_URL}/${id}/status`, { status });
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  // Métodos específicos para itens do pedido
  getOrderItems(orderId: number): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(`${this.API_URL}/${orderId}/items`);
  }

  addOrderItem(orderId: number, itemData: Partial<OrderItem>): Observable<OrderItem> {
    return this.http.post<OrderItem>(`${this.API_URL}/${orderId}/items`, itemData);
  }

  updateOrderItem(orderId: number, itemId: number, itemData: Partial<OrderItem>): Observable<OrderItem> {
    return this.http.put<OrderItem>(`${this.API_URL}/${orderId}/items/${itemId}`, itemData);
  }

  deleteOrderItem(orderId: number, itemId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${orderId}/items/${itemId}`);
  }

  // Métodos para estatísticas
  getOrderStats(): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/stats`);
  }

  getOrdersByDateRange(startDate: string, endDate: string): Observable<OrdersResponse> {
    const params = new HttpParams()
      .set('start_date', startDate)
      .set('end_date', endDate);
    
    return this.http.get<OrdersResponse>(`${this.API_URL}/by-date-range`, { params });
  }
} 