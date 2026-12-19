import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../models';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  product = input.required<IProduct>();

  imageUrl() {
    return this.product().images?.[0]?.url ?? 'https://placehold.co/600x400?text=No+Image';
  }

  categoryName() {
    const category = this.product().category;
    return typeof category === 'object' && category ? category.name : '';
  }
}
