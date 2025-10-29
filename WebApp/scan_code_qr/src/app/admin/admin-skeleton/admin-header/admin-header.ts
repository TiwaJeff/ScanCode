import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-header',
  imports: [],
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css'
})
export class AdminHeader {
 toggleSidebar(): void {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('show'); 
    }
  }

  // Dark/Light mode
  setLightMode(): void {
    document.body.classList.remove('dark-mode');
  }

  setDarkMode(): void {
    document.body.classList.add('dark-mode');
  }


}
