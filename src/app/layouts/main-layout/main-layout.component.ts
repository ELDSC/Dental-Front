import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './main-layout.component.html',
  styles: [`
    .layout-container {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }
    .sidebar {
      width: 250px;
      background: #1e293b;
      color: white;
      padding: 20px;
      display: flex;
      flex-direction: column;
    }
    .brand-logo {
      text-align: center;
      margin: 0 0 30px 0;
      font-size: 24px;
      font-weight: 700;
      color: #0891b2;
    }
    .side-nav {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      color: #cbd5e1;
      text-decoration: none;
      font-weight: 500;
      border-radius: 8px;
      transition: background 0.2s, color 0.2s;
    }
    .nav-item:hover {
      background: #334155;
      color: #fff;
    }
    .nav-item.active {
      background: #0891b2;
      color: #fff;
    }
    .content-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: #f8fafc;
    }
    .topbar {
      height: 60px;
      background: white;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
    }
    .topbar-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .greeting {
      font-weight: 500;
      color: #1e293b;
      font-size: 15px;
    }
    .role-badge {
      background: #e0f2fe;
      color: #0369a1;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.3px;
    }
    .main-content {
      flex: 1;
      padding: 24px;
      overflow-y: auto;
    }
  `]
})
export class MainLayoutComponent {
  authService = inject(AuthService);
  usuario = this.authService.usuarioActual;
}
