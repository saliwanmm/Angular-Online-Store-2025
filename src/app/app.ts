import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, QuillModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('eshop');
}
