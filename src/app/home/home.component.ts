import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: any[] = []; filterbycategory: any;


  constructor(private http: HttpClient, private router: Router, private cartService: CartService) {


  }
  ngOnInit(): void {
    this.http.get<any[]>('assets/products.json').subscribe(data => {
      this.products = data[0].products;


    });
  }
  addToCart(item: any) {
    this.cartService.addItem(item);
  }
}



