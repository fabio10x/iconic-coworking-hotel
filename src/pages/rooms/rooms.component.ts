import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, RouterLink],
  template: `
    <div class="bg-slate-50 min-h-screen pb-20">
      <!-- Header -->
      <div class="bg-slate-900 py-20 px-4 text-center">
        <h1 class="text-3xl md:text-5xl font-bold text-white mb-4">Accommodations</h1>
        <p class="text-slate-400 max-w-xl mx-auto">
          Comfortable spaces designed for rest and productivity.
        </p>
      </div>

      <div class="container mx-auto px-4 -mt-10">
        <div class="grid lg:grid-cols-3 gap-8">
          
          <!-- Main Gallery (Left Side) -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Room 1 -->
            <div class="bg-white rounded-2xl overflow-hidden shadow-md group">
              <div class="relative h-64 md:h-80 overflow-hidden">
                <img 
                  ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/c77e60af.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
                  fill
                  class="object-cover transition duration-700 group-hover:scale-110" 
                  alt="Single Bedroom View 1"
                />
                <div class="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded text-sm z-10">Main Suite</div>
              </div>
              <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                  <h3 class="text-xl font-bold text-slate-900">Standard Single Room</h3>
                  <span class="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold uppercase">Free Cancellation</span>
                </div>
                <p class="text-slate-500 text-sm mb-4">
                  A cozy room featuring a twin bed, ergonomic workspace, and plenty of natural light. Perfect for solo travelers and digital nomads.
                </p>
                <div class="flex flex-wrap gap-2 mb-4">
                  <span class="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">1 Twin Bed</span>
                  <span class="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">Free WiFi</span>
                  <span class="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">Work Desk</span>
                </div>
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-8">
              <!-- Room 2 -->
              <div class="bg-white rounded-2xl overflow-hidden shadow-md group">
                <div class="relative h-48 overflow-hidden">
                   <img 
                    ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/5ff30dc5.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
                    fill
                    class="object-cover transition duration-700 group-hover:scale-110" 
                    alt="Single Bedroom View 2"
                  />
                </div>
                <div class="p-4">
                  <h4 class="font-bold text-slate-800">Room Perspective</h4>
                  <p class="text-xs text-slate-500 mt-1">Efficient layout ensuring you have everything within reach.</p>
                </div>
              </div>

              <!-- Room 3 -->
              <div class="bg-white rounded-2xl overflow-hidden shadow-md group">
                <div class="relative h-48 overflow-hidden">
                   <img 
                    ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/3969edf2.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
                    fill
                    class="object-cover transition duration-700 group-hover:scale-110" 
                    alt="Single Bedroom View 3"
                  />
                </div>
                 <div class="p-4">
                  <h4 class="font-bold text-slate-800">Workspace Detail</h4>
                  <p class="text-xs text-slate-500 mt-1">Dedicated desk area for your laptop and documents.</p>
                </div>
              </div>

               <!-- Bathroom -->
               <div class="bg-white rounded-2xl overflow-hidden shadow-md group md:col-span-2">
                <div class="relative h-64 overflow-hidden">
                   <img 
                    ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/a0b8201c.jpg?impolicy=fcrop&w=1200&h=800&quality=medium" 
                    fill
                    class="object-cover transition duration-700 group-hover:scale-110" 
                    alt="Bathroom"
                  />
                   <div class="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded text-sm z-10">Ensuite Bathroom</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Price & CTA Sidebar (Right Side) -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-2xl shadow-xl p-6 sticky top-24 border border-indigo-50">
              <h3 class="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Availability</h3>
              
              <div class="mb-6">
                <div class="flex justify-between items-end mb-1">
                  <span class="text-slate-500 text-sm">Best Price</span>
                  <span class="text-2xl font-bold text-indigo-600">ETB 3,248</span>
                </div>
                <div class="text-xs text-slate-400 text-right">per night</div>
              </div>

              <div class="space-y-4">
                <div class="bg-slate-50 p-4 rounded-lg">
                  <p class="text-sm text-slate-600 mb-2"><strong>Room Features:</strong></p>
                  <ul class="text-sm text-slate-500 space-y-1">
                    <li class="flex items-center gap-2">✓ 1 Twin Bed</li>
                    <li class="flex items-center gap-2">✓ Private Bathroom</li>
                    <li class="flex items-center gap-2">✓ Ergonomic Desk</li>
                    <li class="flex items-center gap-2">✓ City View</li>
                  </ul>
                </div>

                <a routerLink="/booking" class="block w-full text-center bg-indigo-600 text-white py-4 rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
                  Book Now
                </a>
                
                <p class="text-xs text-center text-slate-500">
                  Instant confirmation • Pay at hotel
                </p>
              </div>

              <div class="mt-8 pt-6 border-t border-slate-100">
                <h4 class="text-sm font-semibold mb-3 text-slate-800">Compare Prices</h4>
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Expedia.com</span>
                    <span class="font-medium">ETB 3,248</span>
                  </div>
                   <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Agoda</span>
                    <span class="font-medium">ETB 3,252</span>
                  </div>
                   <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Booking.com</span>
                    <span class="font-medium">ETB 3,286</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class RoomsComponent {}