import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { interval, Subscription } from 'rxjs';
import { DemoService } from 'src/service/demo.service';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss']
})
export class FilterComponent implements OnInit {
 users: any[] = [];
   notifications: any[] = [];
  pollingSubscription!: Subscription;
  searchForm = this.fb.group({
    name: [''],
    age: [''],
    role: ['']
  });

  constructor(private fb: FormBuilder, private userService: DemoService) {}

  ngOnInit() {
    this.fetchUsers();
    this.loadNotifications();

    // Auto-fetch when form changes
    this.searchForm.valueChanges.subscribe(val => {
      this.fetchUsers(val);
    });
     // First fetch

    // Poll every 30 seconds
    this.pollingSubscription = interval(30000).subscribe(() => {
      this.loadNotifications();
    });
  }

  fetchUsers(filters: any = {}) {
    this.userService.getUsers(filters).subscribe(data => {
      this.users = data;
    });
  }

  loadNotifications(): void {
    this.userService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        console.log('Notifications updated:', data);
      },
      error: (err) => {
        console.error('Error fetching notifications', err);
      }
    });
  }

  manualRefresh(): void {
    this.loadNotifications();
  }

  ngOnDestroy(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }
  

}
