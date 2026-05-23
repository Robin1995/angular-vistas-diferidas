import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ProfileCardComponent } from './profile-card/profile-card.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

@Component({
  selector: 'app-root',
  template: `
    <button class="hamburger" #toggle_menu (click)="toggleSidebar()" aria-label="Toggle menu">
      <span></span>
      <span></span>
      <span></span>
    </button>

    @defer (on interaction(toggle_menu)) {
      <app-sidebar [isOpen]="sidebarOpen()" (close)="closeSidebar()"></app-sidebar>
    } @error {
      <div>Error loading sidebar. Please try again later.</div>
    }

    <div class="content">
      <app-profile-card></app-profile-card>
      <app-profile-card></app-profile-card>
      <app-profile-card></app-profile-card>
    </div>
  `,
  imports: [ProfileCardComponent, SidebarComponent],
  styles: [
    `
    :host {
      display: block;
    }

    .hamburger {
      position: fixed;
      top: 20px;
      left: 20px;
      z-index: 1001;
      width: 44px;
      height: 44px;
      background: white;
      border: none;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      cursor: pointer;
      padding: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.2s ease;

      &:hover {
        transform: scale(1.05);
      }

      &:active {
        transform: scale(0.95);
      }

      span {
        display: block;
        width: 24px;
        height: 2px;
        background: #333;
        border-radius: 2px;
        transition: all 0.3s ease;
      }
    }

    .content {
      padding-top: 20px;
    }

    app-profile-card:not(:last-child) {
      display: block;
      margin-bottom: 18px;
    }
  `,
  ],
})
export class App {
  sidebarOpen = signal(false);

  toggleSidebar() {
    this.sidebarOpen.update((value) => !value);
    console.log(this.sidebarOpen());
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }
}

bootstrapApplication(App, {
  providers: [
    provideAnimationsAsync(), // 3.
  ],
});
