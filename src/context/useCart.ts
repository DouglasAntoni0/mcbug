import { createContext, useContext } from 'react';
import type { CartItem, Product, OrderType, PaymentMethod, Order } from '@/types/menu';

interface CartContextType {
  items: CartItem[];
  orderType: OrderType | null;
  currentOrder: Order | null;
  isLoading: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setOrderType: (type: OrderType) => void;
  getTotal: () => number;
  getItemCount: () => number;
  createOrder: (customerName: string) => Promise<Order>;
  updatePaymentMethod: (paymentMethod: PaymentMethod) => Promise<void>;
  completePayment: () => Promise<void>;
  cancelOrder: () => Promise<void>;
  resetOrder: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
