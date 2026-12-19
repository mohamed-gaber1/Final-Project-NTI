import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { ProductService } from '../../../services/product-service';
import { ProductForm } from '../product-form/product-form';

@Component({
  selector: 'app-edit-modal',
  imports: [ProductForm],
  templateUrl: './edit-modal.html',
  styleUrl: './edit-modal.css',
})
export class EditModal {
  activeModal = inject(NgbActiveModal);
  productService = inject(ProductService);

  async updateProduct(data: FormData) {
    try {
      const res = await this.productService.updateProduct(data);

      console.log(res);
      toast.success('Product is updated successfully');
      this.activeModal.close();
    } catch (error: any) {
      console.error(error);
      toast.error(error?.error?.message || 'Failed to update product');
    }
  }
}
