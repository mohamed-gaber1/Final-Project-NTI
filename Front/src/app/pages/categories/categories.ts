import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  categories = [
    { name: 'Sports', value: 'Sportes', description: 'Explore our sports collection.' },
    { name: 'Clothes', value: 'Colses', description: 'Discover our clothes collection.' },
    { name: 'Electronics', value: 'Electronics', description: 'Find your favorite electronics.' },
  ];
}
