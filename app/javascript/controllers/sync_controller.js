import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="sync"
export default class extends Controller {
  static targets = ["form"]
  
  connect() {
    console.log('Sync controller connected');
    this.setupOfflineHandling();
  }
  
  setupOfflineHandling() {
    // Listen for form submissions
    if (this.hasFormTarget) {
      this.formTarget.addEventListener('submit', this.handleFormSubmit.bind(this));
    }
  }
  
  async handleFormSubmit(event) {
    // Check if we're offline
    if (!navigator.onLine) {
      event.preventDefault();
      console.log('Offline detected, queuing operation for sync');
      
      const form = event.target;
      const formData = new FormData(form);
      
      await this.queueForSync({
        url: form.action,
        method: form.method.toUpperCase(),
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        },
        body: formData,
        timestamp: Date.now()
      });
      
      // Show user feedback
      this.showOfflineMessage();
      
      // Register for background sync
      if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
        const registration = await navigator.serviceWorker.ready;
        await registration.sync.register('timer-sync');
        console.log('Background sync registered');
      }
    }
  }
  
  async queueForSync(operation) {
    try {
      const db = await this.openSyncDB();
      const tx = db.transaction('sync-store', 'readwrite');
      const store = tx.objectStore('sync-store');
      
      operation.id = `sync-${Date.now()}-${Math.random()}`;
      await store.add(operation);
      
      console.log('Operation queued for sync:', operation.id);
    } catch (error) {
      console.error('Failed to queue operation:', error);
    }
  }
  
  openSyncDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('momentous-sync', 1);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('sync-store')) {
          db.createObjectStore('sync-store', { keyPath: 'id' });
        }
      };
    });
  }
  
  showOfflineMessage() {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded z-50';
    notification.innerHTML = `
      <div class="flex items-center">
        <span class="text-sm">📡 You're offline. Changes will sync when connected.</span>
        <button class="ml-4 text-yellow-700 hover:text-yellow-900" onclick="this.parentElement.parentElement.remove()">×</button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 5000);
  }
}
