import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebar } from './admin/admin-skeleton/admin-sidebar/admin-sidebar';
import { AdminHeader } from './admin/admin-skeleton/admin-header/admin-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  AdminHeader, AdminSidebar ],
   templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('scan_code_qr');
}
