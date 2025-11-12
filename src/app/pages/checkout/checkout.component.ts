import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  cartTotal: number = 0;
  
  // Form Data
  shippingInfo = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA'
  };

  paymentInfo = {
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  };

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCart();
    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
    this.cartTotal = this.cartService.getCartTotal();
  }

  getDiscountedPrice(price: number, discount: number): number {
    return price - (price * discount / 100);
  }

  submitOrder() {
    // Validate form
    if (!this.validateForm()) {
      alert('Please fill in all required fields');
      return;
    }

    // Process order (simulation)
    alert('Order placed successfully! Thank you for your purchase.');
    this.cartService.clearCart();
    this.router.navigate(['/products']);
  }

  validateForm(): boolean {
    const { firstName, lastName, email, address, city, zipCode } = this.shippingInfo;
    const { cardNumber, cardHolder, expiryDate, cvv } = this.paymentInfo;
    
    return !!(firstName && lastName && email && address && city && zipCode &&
              cardNumber && cardHolder && expiryDate && cvv);
  }
}
