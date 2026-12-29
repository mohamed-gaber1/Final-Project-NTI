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

  // The API stores category slugs with their own spelling (Sportes, Colses);
  // show the readable label instead of the raw value.
  private readonly categoryLabels: Record<string, string> = {
    Sportes: 'Sports',
    Colses: 'Clothes',
    Electronics: 'Electronics',
  };

  imageUrl() {
    return this.product().images?.[0]?.url ?? 'https://placehold.co/600x400?text=No+Image';
  }

  categoryName() {
    const category = this.product().category;

    if (typeof category === 'object' && category) {
      return category.name ?? '';
    }

    return this.categoryLabels[category] ?? category ?? '';
  }
}
