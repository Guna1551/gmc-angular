import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Topbar } from "./shared/topbar/topbar";
import { Navbar } from "./shared/navbar/navbar";
import { Footer } from "./shared/footer/footer";
import { LocationStrategy, HashLocationStrategy } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Topbar, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [
    {provide: LocationStrategy, useClass: HashLocationStrategy}
  ]
})
export class App {
  protected readonly title = signal('cts');
}
