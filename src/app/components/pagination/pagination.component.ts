import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/model/product';
import { DemoService } from 'src/service/demo.service';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent implements OnInit {
  products: Product[] = [];
  page = 1;
  pageSize = 10; // show 10 items per page
  totalItems = 0;
  totalPages = 0;
  loading = false;
  error = '';

  constructor(private productService: DemoService) {}

  ngOnInit(): void {
    this.loadPage(this.page);
  }

  loadPage(page: number) {
    this.loading = true;
    this.productService.getProducts(page, this.pageSize).subscribe({
      next: (res) => {
        this.products = res.items;
        this.totalItems = res.total;
        this.totalPages = Math.ceil(this.totalItems / this.pageSize);
        this.page = page;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Could not load products.';
        this.loading = false;
      }
    });
  }

  prev() {
    if (this.page > 1) this.loadPage(this.page - 1);
  }

  next() {
    if (this.page < this.totalPages) this.loadPage(this.page + 1);
  }

  goTo(pageNumber: number) {
    if (pageNumber >= 1 && pageNumber <= this.totalPages) {
      this.loadPage(pageNumber);
    }
  }


}
