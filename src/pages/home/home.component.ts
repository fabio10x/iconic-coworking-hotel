import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, NgOptimizedImage],
  template: `
    <!-- Hero Section -->
    <section class="relative h-[85vh] w-full overflow-hidden">
      <div class="absolute inset-0 bg-black/40 z-10"></div>
      <img 
        ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/5ff30dc5.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
        fill
        priority
        alt="Iconic Coworking Hotel Room"
        class="object-cover w-full h-full"
      />
      <div class="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4">
        <span class="inline-block py-1 px-3 rounded-full bg-indigo-500/20 text-indigo-100 border border-indigo-400/30 backdrop-blur-md text-sm font-medium mb-4">
          Welcome to Addis Ababa
        </span>
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg max-w-4xl">
          Work, Rest, & Thrive at <br/><span class="text-indigo-300 italic">Iconic Coworking</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl drop-shadow-md">
          Experience the perfect fusion of a luxury hotel and a high-end coworking space in the Kirkos neighborhood.
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
          <a routerLink="/booking" class="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition transform hover:scale-105 shadow-lg">
            Check Availability
          </a>
          <a routerLink="/contact" class="px-8 py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-full font-semibold hover:bg-white/20 transition">
            View Location
          </a>
        </div>
      </div>
    </section>

    <!-- Ratings & Summary -->
    <section class="py-12 bg-white border-b border-slate-100">
      <div class="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16">
        <div class="flex items-center gap-3">
          <div class="text-4xl font-bold text-slate-800">4.1</div>
          <div class="flex flex-col">
            <div class="flex text-yellow-400 text-sm">
              ★★★★☆
            </div>
            <span class="text-sm text-slate-500 font-medium">(11 Reviews)</span>
          </div>
        </div>
        <div class="h-12 w-px bg-slate-200 hidden md:block"></div>
        <div class="flex items-center gap-4">
          <div class="p-3 bg-indigo-50 rounded-full text-indigo-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.348 14.652a3.75 3.75 0 0 1 0-5.304m5.304 0a3.75 3.75 0 0 1 0 5.304m-7.425 2.121a6.75 6.75 0 0 1 0-9.546m9.546 0a6.75 6.75 0 0 1 0 9.546M5.106 18.894c-3.808-3.807-3.808-9.98 0-13.788m13.788 0c3.808 3.807 3.808 9.98 0 13.788M12 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-slate-800">Free Wi-Fi</h3>
            <p class="text-xs text-slate-500">High speed connection</p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="p-3 bg-indigo-50 rounded-full text-indigo-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-slate-800">Free Parking</h3>
            <p class="text-xs text-slate-500">Secure onsite parking</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-16 md:py-24 bg-slate-50">
      <div class="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold mb-6 text-slate-800">A Hub for Modern Travelers</h2>
          <p class="text-slate-600 leading-relaxed mb-6">
            Located at <strong>1 Ethio China St, Addis Ababa</strong>, our hotel offers a unique blend of hospitality and productivity. 
            Whether you are here for business in the government hub of Meskel Square or exploring history museums, 
            Iconic Coworking Hotel is your ideal base.
          </p>
          <ul class="space-y-4 mb-8">
            <li class="flex items-center gap-3 text-slate-700">
              <span class="w-2 h-2 rounded-full bg-indigo-600"></span>
              Situated in the Kirkos neighborhood
            </li>
            <li class="flex items-center gap-3 text-slate-700">
              <span class="w-2 h-2 rounded-full bg-indigo-600"></span>
              Close to upscale restaurants & hotels
            </li>
            <li class="flex items-center gap-3 text-slate-700">
              <span class="w-2 h-2 rounded-full bg-indigo-600"></span>
              Coworking spaces designed for focus
            </li>
          </ul>
          <a routerLink="/rooms" class="text-indigo-600 font-semibold hover:text-indigo-800 flex items-center gap-2 group">
            See our rooms 
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
        <div class="relative rounded-2xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition duration-500 h-[400px] w-full">
          <img 
            ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/c77e60af.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
            fill
            alt="Room Interior" 
            class="object-cover w-full h-full"
          />
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {}