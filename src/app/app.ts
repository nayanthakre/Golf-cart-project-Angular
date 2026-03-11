import { Component, signal } from '@angular/core';

import { About } from './components/about/about';
import { Cards } from './components/cards/cards';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Inventory } from './components/inventory/inventory';
import { Navbar } from './components/navbar/navbar';
import { Shop } from './components/shop/shop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Hero, Inventory, Cards, Shop, About, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('golf-cart-site');
}
