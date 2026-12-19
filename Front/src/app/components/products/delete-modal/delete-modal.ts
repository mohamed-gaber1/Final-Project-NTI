import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { ProductService } from '../../../services/product-service';

@Component({
  selector: 'app-delete-modal',
  imports: [],
  templateUrl: './delete-modal.html',
  styleUrl: './delete-modal.css',
})
export class DeleteModal {
  activeModal = inject(NgbActiveModal);
  productService = inject(ProductService);

  async deleteProduct() {
    try {
      const id = this.productService.id();

      if (!id) {
        toast.error('Product ID is missing');
        return;
      }

      const res = await this.productService.deleteProduct(id);

      console.log(res);
      toast.success('Product is deleted successfully');
      this.activeModal.close();
    } catch (error: any) {
      console.error(error);
      toast.error(error?.error?.message || 'Failed to delete product');
    }
  }
}
