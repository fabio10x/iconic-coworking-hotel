import { Component, inject, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, NgOptimizedImage],
  template: `
    <div class="bg-slate-50 min-h-screen py-12">
      <div class="container mx-auto px-4">
        <div class="max-w-5xl mx-auto">
          <!-- Page Header -->
          <div class="mb-8 text-center md:text-left">
             <a routerLink="/rooms" class="inline-flex items-center text-slate-500 hover:text-indigo-600 mb-4 text-sm font-medium transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 mr-1">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
              Back to Rooms
            </a>
            <h1 class="text-3xl md:text-4xl font-bold text-slate-900">Secure Your Reservation</h1>
            <p class="text-slate-500 mt-2">Complete your booking details below.</p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            
            <!-- Booking Form Section -->
            <div class="md:col-span-2">
              <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8">
                <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" class="space-y-6">
                  
                  <div class="grid md:grid-cols-2 gap-6">
                    <!-- Check-in -->
                    <div class="space-y-2">
                      <label class="block text-sm font-semibold text-slate-700">Check-in Date</label>
                      <div class="relative">
                        <input 
                          type="date" 
                          formControlName="checkIn"
                          [min]="today"
                          class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-colors"
                          [class.border-red-300]="showErrors() && f['checkIn'].invalid"
                          [class.bg-red-50]="showErrors() && f['checkIn'].invalid"
                        >
                      </div>
                      @if (showErrors() && f['checkIn'].errors?.['required']) {
                        <p class="text-red-500 text-xs font-medium">Please select a check-in date.</p>
                      }
                    </div>
                    
                    <!-- Check-out -->
                    <div class="space-y-2">
                      <label class="block text-sm font-semibold text-slate-700">Check-out Date</label>
                      <div class="relative">
                        <input 
                          type="date" 
                          formControlName="checkOut"
                          [min]="bookingForm.get('checkIn')?.value || today"
                          class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-colors"
                          [class.border-red-300]="showErrors() && (f['checkOut'].invalid || bookingForm.errors?.['dateRangeInvalid'])"
                          [class.bg-red-50]="showErrors() && (f['checkOut'].invalid || bookingForm.errors?.['dateRangeInvalid'])"
                        >
                      </div>
                      @if (showErrors() && f['checkOut'].errors?.['required']) {
                        <p class="text-red-500 text-xs font-medium">Please select a check-out date.</p>
                      }
                      @else if (showErrors() && bookingForm.errors?.['dateRangeInvalid']) {
                         <p class="text-red-500 text-xs font-medium">Check-out must be after check-in.</p>
                      }
                    </div>
                  </div>

                  <!-- Guests & Room Type -->
                  <div class="grid md:grid-cols-2 gap-6">
                     <div class="space-y-2">
                      <label class="block text-sm font-semibold text-slate-700">Guests</label>
                      <div class="relative">
                        <input 
                            type="number" 
                            formControlName="guests"
                            min="1"
                            class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-colors"
                            [class.border-red-300]="showErrors() && f['guests'].invalid"
                            [class.bg-red-50]="showErrors() && f['guests'].invalid"
                        >
                        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                        </span>
                      </div>
                       @if (showErrors() && f['guests'].invalid) {
                        <p class="text-red-500 text-xs font-medium">At least 1 guest is required.</p>
                      }
                    </div>
                    
                    <div class="space-y-2">
                       <label class="block text-sm font-semibold text-slate-700">Room Type</label>
                       <select class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 appearance-none">
                          <option>Standard Single Room</option>
                       </select>
                    </div>
                  </div>

                  <!-- Personal Info (Mock) -->
                  <div class="pt-4 border-t border-slate-100">
                    <h3 class="text-lg font-bold text-slate-800 mb-4">Contact Information</h3>
                    <div class="grid md:grid-cols-2 gap-6">
                      <div class="space-y-2">
                        <label class="block text-sm font-semibold text-slate-700">First Name</label>
                        <input type="text" placeholder="John" class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                      </div>
                      <div class="space-y-2">
                        <label class="block text-sm font-semibold text-slate-700">Last Name</label>
                        <input type="text" placeholder="Doe" class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                      </div>
                      <div class="space-y-2 md:col-span-2">
                        <label class="block text-sm font-semibold text-slate-700">Email Address</label>
                        <input type="email" placeholder="john@example.com" class="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                      </div>
                    </div>
                  </div>

                  <div class="pt-6">
                    <button type="submit" class="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
                      <span>Confirm Booking</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                    <p class="text-center text-sm text-slate-400 mt-4">
                      No payment required today. You'll pay at the property.
                    </p>
                  </div>

                </form>
              </div>
            </div>

            <!-- Order Summary Sidebar -->
            <div class="md:col-span-1">
              <div class="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden sticky top-24">
                <div class="relative h-48">
                   <img 
                    ngSrc="https://images.trvl-media.com/lodging/123000000/122360000/122352900/122352895/c77e60af.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
                    fill
                    class="object-cover" 
                    alt="Room Preview"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div class="absolute bottom-4 left-4 text-white">
                    <h3 class="font-bold text-lg">Standard Single Room</h3>
                    <p class="text-sm opacity-90">Iconic Coworking Hotel</p>
                  </div>
                </div>
                
                <div class="p-6 space-y-4">
                  <div>
                    <div class="flex justify-between items-center text-sm text-slate-600 mb-1">
                      <span>Price per night</span>
                      <span class="font-semibold text-slate-900">ETB 3,248</span>
                    </div>
                    <div class="flex justify-between items-center text-sm text-slate-600">
                      <span>Taxes & Fees</span>
                      <span class="font-semibold text-slate-900">Included</span>
                    </div>
                  </div>

                  <div class="border-t border-slate-100 pt-4">
                     <div class="flex justify-between items-center">
                      <span class="font-bold text-slate-800">Total</span>
                      <span class="font-bold text-xl text-indigo-600">ETB 3,248</span>
                    </div>
                    <p class="text-xs text-slate-400 text-right mt-1">*Based on 1 night stay</p>
                  </div>

                  <div class="bg-indigo-50 p-4 rounded-xl mt-4">
                    <h4 class="text-indigo-900 font-bold text-sm mb-2">Free Perks</h4>
                    <ul class="text-xs text-indigo-700 space-y-1">
                      <li class="flex items-center gap-2">✓ Free Cancellation until Dec 13</li>
                      <li class="flex items-center gap-2">✓ High-speed WiFi included</li>
                      <li class="flex items-center gap-2">✓ Co-working space access</li>
                    </ul>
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
export class BookingComponent {
  private fb = inject(FormBuilder);
  
  today = new Date().toISOString().split('T')[0];
  tomorrow = new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0];

  bookingForm = this.fb.group({
    checkIn: [this.today, [Validators.required]],
    checkOut: [this.tomorrow, [Validators.required]],
    guests: [2, [Validators.required, Validators.min(1)]]
  }, { validators: this.dateRangeValidator });

  showErrors = signal(false);

  get f() {
    return this.bookingForm.controls;
  }

  dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const start = group.get('checkIn')?.value;
    const end = group.get('checkOut')?.value;
    
    if (!start || !end) {
      return null;
    }

    if (new Date(start) >= new Date(end)) {
      return { dateRangeInvalid: true };
    }
    return null;
  }

  onSubmit() {
    this.showErrors.set(true);
    if (this.bookingForm.valid) {
      alert(`Booking confirmed for ${this.bookingForm.value.guests} guest(s) from ${this.bookingForm.value.checkIn} to ${this.bookingForm.value.checkOut}`);
    }
  }
}