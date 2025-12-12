import { Component, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav 
      class="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent"
      [class.bg-white]="isScrolled()"
      [class.shadow-md]="isScrolled()"
      [class.py-2]="isScrolled()"
      [class.py-4]="!isScrolled()"
      [class.bg-white\/90]="isScrolled()"
      [class.backdrop-blur-sm]="isScrolled()"
      [class.border-slate-200]="isScrolled()"
    >
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <!-- Logo -->
        <a routerLink="/" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <span class="text-indigo-600 text-3xl">❖</span> Iconic Hotel
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8 items-center">
          <a routerLink="/" routerLinkActive="text-indigo-600 font-medium" [routerLinkActiveOptions]="{exact: true}" class="text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer">Overview</a>
          <a routerLink="/rooms" routerLinkActive="text-indigo-600 font-medium" class="text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer">Rooms & Prices</a>
          <a routerLink="/contact" routerLinkActive="text-indigo-600 font-medium" class="text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer">Location</a>
          <a routerLink="/booking" class="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer no-underline">
            Book Now
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button (click)="toggleMenu()" class="md:hidden text-slate-700 p-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      @if (isMobileMenuOpen()) {
        <div class="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-lg flex flex-col p-4 space-y-4 animate-fade-in">
          <a (click)="toggleMenu()" routerLink="/" routerLinkActive="text-indigo-600" [routerLinkActiveOptions]="{exact: true}" class="text-slate-600 font-medium p-2 block">Overview</a>
          <a (click)="toggleMenu()" routerLink="/rooms" routerLinkActive="text-indigo-600" class="text-slate-600 font-medium p-2 block">Rooms & Prices</a>
          <a (click)="toggleMenu()" routerLink="/contact" routerLinkActive="text-indigo-600" class="text-slate-600 font-medium p-2 block">Location</a>
          <a routerLink="/booking" (click)="toggleMenu()" class="w-full bg-indigo-600 text-white px-5 py-3 rounded-lg font-medium shadow-sm block text-center">
            Book Now
          </a>
        </div>
      }
    </nav>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fadeIn 0.2s ease-out forwards;
    }
  `]
})
export class NavbarComponent {
  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }
}