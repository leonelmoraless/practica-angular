import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeContent } from './home-content/home-content';
import { User } from './user/user';
import { Login } from './login/login';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeContent, User, Login],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('practica-angular');
}
