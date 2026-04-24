import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  pricing = {
    columns: ['Basic', 'Premium'],
    rows: [
      { item: 'Small', prices: [100, 150] },
      { item: 'Medium', prices: [120, 180] },
      { item: 'Large', prices: [140, 210] }
    ]
  };

  addColumn() {
    this.pricing.columns.push('New Plan');
    this.pricing.rows.forEach(row => row.prices.push(0));
  }

  removeColumn(index: number) {
    this.pricing.columns.splice(index, 1);
    this.pricing.rows.forEach(row => row.prices.splice(index, 1));
  }
}