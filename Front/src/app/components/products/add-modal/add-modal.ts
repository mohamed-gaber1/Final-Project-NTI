import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { ProductService } from '../../../services/product-service';
import { ProductForm } from '../product-form/product-form';

@Component({
  selector: 'app-add-modal',
  imports: [ProductForm],
  templateUrl: './add-modal.html',
  styleUrl: './add-modal.css',
})
export class AddModal {
  activeModal = inject(NgbActiveModal);
  productService = inject(ProductService);

  async addProduct(data: FormData) {
    try {
      const res = await this.productService.createProduct(data);
      console.log(res);
      toast.success('product is added successfully');
      this.activeModal.close();
    } catch (error: any) {
      console.error(error);
      toast.error(`Error : ${error.error.message}`);
    }
  }
}
