import { Component, signal, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from "./sidebar/sidebar";
import { Navbar } from "./navbar/navbar";
import { Dashboard } from "./dashboard/dashboard";
import { NgApexchartsModule } from "ng-apexcharts";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, Navbar, Dashboard, NgApexchartsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  ngAfterViewInit(): void {
    const sidebarToggle = document.querySelector('[data-drawer-toggle="default-sidebar"]');
    const sidebar = document.getElementById('default-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const profile = document.getElementById('user-menu-button');

    const toggleSidebar = () => {
      sidebar?.classList.toggle('-translate-x-full');
      overlay?.classList.toggle('hidden');
    };

    profile?.addEventListener('click', () => {
      const dropdown = document.getElementById('user-dropdown');
      dropdown?.classList.toggle('hidden');
    });

    sidebarToggle?.addEventListener('click', toggleSidebar);
    overlay?.addEventListener('click', toggleSidebar);
  }



  protected readonly title = signal('erp');
}
