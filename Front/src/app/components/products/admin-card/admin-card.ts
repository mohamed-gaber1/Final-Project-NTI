
import { Component, inject, input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IProduct } from '../../../models';
import { ProductService } from '../../../services/product-service';
import { DeleteModal } from '../delete-modal/delete-modal';
import { EditModal } from '../edit-modal/edit-modal';

@Component({
  selector: 'app-admin-card',
  imports: [],
  templateUrl: './admin-card.html',
  styleUrl: './admin-card.css',
})
export class AdminCard {
  product = input.required<IProduct>();

  private modalService = inject(NgbModal);
  private productService = inject(ProductService);

  imageUrl() {
    return this.product().images?.[0]?.url ?? 'https://placehold.co/600x400?text=No+Image';
  }

  openEdit(id: string) {
    this.productService.id.set(id);
    this.modalService.open(EditModal);
  }

  openDelete(id: string) {
    this.productService.id.set(id);
    this.modalService.open(DeleteModal);
  }
}
