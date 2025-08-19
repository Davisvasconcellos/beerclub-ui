import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../shared/services/auth.service';

interface UserCard {
  id: string;
  plan: string;
}

interface Promo {
  id: number;
  title: string;
  description: string;
  buttonText: string;
}

interface OrderItem {
  id: number;
  name: string;
  image: string;
  originalPrice: number;
  finalPrice: number;
  saved: number;
  paidAt: Date;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class HomeComponent implements OnInit {
  currentUser: User | null = null;
  userRole: string = '';
  
  userCard: UserCard = {
    id: '000123',
    plan: 'Gold'
  };

  today = new Date();
  totalSpent = 39.00;
  totalSaved = 12.00;

  promos: Promo[] = [
    {
      id: 1,
      title: 'Happy Hour',
      description: 'Chopp em dobro das 17h às 19h',
      buttonText: 'Usar agora'
    },
    {
      id: 2,
      title: 'Combo Petisco',
      description: 'Porção + Cerveja por R$29',
      buttonText: 'Ver mais'
    },
    {
      id: 3,
      title: 'VIP Gold',
      description: '10% OFF no mês',
      buttonText: 'Ativar'
    },
    {
      id: 4,
      title: 'Caipirinha Free',
      description: 'Na 1ª compra do app',
      buttonText: 'Quero!'
    }
  ];

  orderItems: OrderItem[] = [
    {
      id: 1,
      name: 'Chopp Heineken 600ml',
      image: 'https://dcdn-us.mitiendanube.com/stores/001/043/122/products/cerveja-heineken-600-ml1-b4723f8fa38b73d53b15676918580599-640-0.jpg',
      originalPrice: 12.00,
      finalPrice: 9.00,
      saved: 3.00,
      paidAt: new Date('2025-08-01T18:42:00')
    },
    {
      id: 2,
      name: 'Porção de Fritas',
      image: 'https://dcdn-us.mitiendanube.com/stores/001/043/122/products/cerveja-heineken-600-ml1-b4723f8fa38b73d53b15676918580599-640-0.jpg',
      originalPrice: 22.00,
      finalPrice: 18.00,
      saved: 4.00,
      paidAt: new Date('2025-08-01T19:10:00')
    },
    {
      id: 3,
      name: 'Caipirinha Limão',
      image: 'https://dcdn-us.mitiendanube.com/stores/001/043/122/products/cerveja-heineken-600-ml1-b4723f8fa38b73d53b15676918580599-640-0.jpg',
      originalPrice: 17.00,
      finalPrice: 12.00,
      saved: 5.00,
      paidAt: new Date('2025-08-01T20:00:00')
    }
  ];

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    // Carregar dados do usuário atual
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.userRole = user?.role || '';
      this.loadUserData();
      this.loadOrders();
    });
  }

  loadUserData() {
    // TODO: Implementar carregamento dos dados do usuário
    console.log('Loading user data...');
  }

  loadOrders() {
    // TODO: Implementar carregamento dos pedidos
    console.log('Loading orders...');
  }

  usePromo(promo: Promo) {
    console.log('Using promo:', promo);
    // TODO: Implementar lógica de uso da promoção
  }

  // Métodos para verificar o perfil do usuário
  isMaster(): boolean {
    return this.userRole === 'master';
  }

  isAdmin(): boolean {
    return this.userRole === 'admin';
  }

  isGerente(): boolean {
    return this.userRole === 'manager';
  }

  isGarcom(): boolean {
    return this.userRole === 'waiter';
  }

  isCliente(): boolean {
    return this.userRole === 'customer';
  }

  getRoleDisplayName(): string {
    const roleNames = {
      'master': 'Master Administrador',
      'admin': 'Administrador',
      'manager': 'Gerente',
      'waiter': 'Garçom',
      'customer': 'Cliente'
    };
    return roleNames[this.userRole as keyof typeof roleNames] || 'Usuário';
  }

  getRoleDescription(): string {
    const roleDescriptions = {
      'master': 'Acesso total ao sistema, gerenciamento de todas as lojas e usuários',
      'admin': 'Administração da loja, gestão de produtos, pedidos e funcionários',
      'manager': 'Gestão operacional, acompanhamento de vendas e controle de estoque',
      'waiter': 'Atendimento ao cliente, registro de pedidos e acompanhamento de mesas',
      'customer': 'Visualização de produtos, realização de pedidos e acompanhamento de comandas'
    };
    return roleDescriptions[this.userRole as keyof typeof roleDescriptions] || 'Usuário do sistema';
  }
} 