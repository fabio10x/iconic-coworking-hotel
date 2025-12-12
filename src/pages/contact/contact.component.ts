import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <div class="bg-white min-h-screen">
      <!-- Header -->
      <div class="bg-slate-50 py-16 text-center border-b border-slate-100">
        <h1 class="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Location & Contact</h1>
        <p class="text-slate-500">Find us in the heart of the city</p>
      </div>

      <div class="container mx-auto px-4 py-12">
        <div class="grid md:grid-cols-2 gap-12">
          
          <!-- Contact Info -->
          <div class="space-y-8">
            <div>
              <h2 class="text-2xl font-bold text-slate-800 mb-6">Get in Touch</h2>
              <div class="space-y-6">
                <div class="flex items-start gap-4">
                  <div class="p-3 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-slate-900">Address</h3>
                    <p class="text-slate-600">1 Ethio China St</p>
                    <p class="text-slate-600">Addis Ababa, Ethiopia</p>
                    <p class="text-slate-500 text-sm mt-1">Neighborhood: Kirkos</p>
                    <p class="text-slate-500 text-sm">Plus Code: XQJ7+J7 Addis Ababa</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="p-3 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-slate-900">Phone</h3>
                    <p class="text-slate-600">094 155 5553</p>
                    <p class="text-sm text-green-600 mt-1">Available 24/7</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="p-3 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-slate-900">Hours</h3>
                    <p class="text-slate-600">Check-in: 2:00 PM</p>
                    <p class="text-slate-600">Check-out: 12:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="bg-indigo-900 text-white p-6 rounded-2xl mt-8">
               <h3 class="font-bold mb-2">Good for visitors</h3>
               <p class="text-sm text-indigo-200 leading-relaxed">
                 We are located in a government hub with events in Meskel Square & history museums. Upscale restaurants & hotels are within walking distance.
               </p>
            </div>
          </div>

          <!-- Map Simulation -->
          <div class="h-96 md:h-auto bg-slate-200 rounded-2xl overflow-hidden relative shadow-inner">
            <!-- Simulated Map Visual -->
            <div class="absolute inset-0 bg-[#e5e7eb] flex items-center justify-center opacity-50">
               <!-- Grid lines to simulate map -->
               <div class="w-full h-full" style="background-image: radial-gradient(#cbd5e1 2px, transparent 2px); background-size: 30px 30px;"></div>
            </div>
            
            <!-- Map Pin -->
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div class="w-12 h-12 text-red-500 drop-shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path fill-rule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
                </svg>
              </div>
              <div class="bg-white px-3 py-1 rounded shadow-md text-xs font-bold mt-1 text-slate-800">
                Iconic Coworking Hotel
              </div>
            </div>

            <!-- Zoom Controls Simulation -->
            <div class="absolute bottom-4 right-4 flex flex-col gap-2">
               <button class="w-8 h-8 bg-white rounded shadow text-slate-600 hover:bg-slate-50 flex items-center justify-center font-bold">+</button>
               <button class="w-8 h-8 bg-white rounded shadow text-slate-600 hover:bg-slate-50 flex items-center justify-center font-bold">-</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class ContactComponent {}