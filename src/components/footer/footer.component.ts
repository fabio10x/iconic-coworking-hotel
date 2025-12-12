import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-slate-900 text-white py-12 mt-auto">
      <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-xl font-serif font-bold mb-4 flex items-center gap-2">
            <span class="text-indigo-400">❖</span> Iconic Coworking
          </h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            The perfect blend of productivity and comfort in the heart of Addis Ababa.
          </p>
        </div>
        <div>
          <h4 class="font-bold mb-4 text-slate-200">Contact</h4>
          <ul class="space-y-2 text-slate-400 text-sm">
            <li>1 Ethio China St, Addis Ababa</li>
            <li>Kirkos Neighborhood</li>
            <li>+251 94 155 5553</li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4 text-slate-200">Policies</h4>
          <ul class="space-y-2 text-slate-400 text-sm">
            <li>Check-in: 2:00 PM</li>
            <li>Check-out: 12:00 PM</li>
            <li>Free Cancellation (See terms)</li>
          </ul>
        </div>
      </div>
      <div class="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        &copy; 2024 Iconic Coworking Hotel. All rights reserved.
      </div>
    </footer>
  `
})
export class FooterComponent {}