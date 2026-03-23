import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Hello World';
  backendMessage = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<{ message: string }>('/api/hello').subscribe({
      next: (response) => {
        this.backendMessage = response.message;
      },
      error: (err) => {
        this.backendMessage = 'Could not reach backend API';
        console.error('API error:', err);
      }
    });
  }
}
