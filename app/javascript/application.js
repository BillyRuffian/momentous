// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import '@hotwired/turbo-rails'
import 'controllers'

console.log('Application.js loaded');

// Network status monitoring
function updateNetworkStatus() {
  const statusElement = document.getElementById('network-status');
  if (statusElement) {
    if (navigator.onLine) {
      statusElement.className = 'fixed top-4 left-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm z-50';
      statusElement.textContent = '🟢 Online';
    } else {
      statusElement.className = 'fixed top-4 left-4 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm z-50';
      statusElement.textContent = '🔴 Offline';
    }
  }
}

// Monitor network status
window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
window.addEventListener('load', updateNetworkStatus);

// Service Worker Registration
console.log('Checking service worker support...');
if ('serviceWorker' in navigator) {
  console.log('Service Worker supported');
  
  // Try to register immediately for testing
  console.log('Attempting immediate registration...');
  navigator.serviceWorker.register('/service-worker')
    .then((registration) => {
      console.log('SW registered immediately: ', registration);
      console.log('SW scope: ', registration.scope);
      
      // Listen for service worker updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'activated') {
            console.log('New service worker activated');
          }
        });
      });
    })
    .catch((registrationError) => {
      console.error('SW immediate registration failed: ', registrationError);
    });
  
  window.addEventListener('load', () => {
    console.log('Window loaded, registering service worker...');
    navigator.serviceWorker.register('/service-worker')
      .then((registration) => {
        console.log('SW registered on load: ', registration);
        console.log('SW scope: ', registration.scope);
      })
      .catch((registrationError) => {
        console.error('SW registration on load failed: ', registrationError);
      });
  });
} else {
  console.log('Service Worker not supported');
}
