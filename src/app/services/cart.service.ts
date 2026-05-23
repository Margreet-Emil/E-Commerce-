import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<any[]>([]);
  cartItems$ = this.cartItems.asObservable();

  getItems() {
    return this.cartItems.getValue();
  }

  addItem(item: any) {
    const items = this.getItems();
    const found = items.find(i => i.id === item.id);
    if (found) {
      found.quantity += 1;
    } else {
      items.push({ ...item, quantity: 1 });
    }
    this.cartItems.next(items);
  }

  removeItem(id: number) {
    const items = this.getItems().filter(i => i.id !== id);
    this.cartItems.next(items);
  }

  updateQuantity(id: number, change: number) {
    const items = this.getItems().map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + change) };
      }
      return item;
    });
    this.cartItems.next(items);
  }

  clearCart() {
    this.cartItems.next([]);
  }
}
