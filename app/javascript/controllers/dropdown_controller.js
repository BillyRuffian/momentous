import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="dropdown"
export default class extends Controller {
  static targets = ["button", "menu", "arrow"]

  connect() {
    console.log('Dropdown controller connected')
    this.isOpen = false
    
    // Ensure menu starts in closed state
    this.ensureClosedState()
    
    // Close dropdown when clicking outside
    this.boundCloseOnClickOutside = this.closeOnClickOutside.bind(this)
    document.addEventListener('click', this.boundCloseOnClickOutside)
  }

  disconnect() {
    console.log('Dropdown controller disconnected')
    if (this.boundCloseOnClickOutside) {
      document.removeEventListener('click', this.boundCloseOnClickOutside)
    }
  }

  toggle(event) {
    console.log('Dropdown toggle clicked, current state:', this.isOpen)
    event.preventDefault()
    event.stopPropagation()

    if (this.isOpen) {
      this.close()
    } else {
      this.open()
    }
  }

  open() {
    console.log('Opening dropdown')
    this.isOpen = true
    if (this.hasMenuTarget) {
      this.menuTarget.classList.remove('opacity-0', 'invisible', 'scale-95')
      this.menuTarget.classList.add('opacity-100', 'visible', 'scale-100')
    }
    if (this.hasArrowTarget) {
      this.arrowTarget.classList.add('rotate-180')
    }
  }

  close() {
    console.log('Closing dropdown')
    this.isOpen = false
    if (this.hasMenuTarget) {
      this.menuTarget.classList.remove('opacity-100', 'visible', 'scale-100')
      this.menuTarget.classList.add('opacity-0', 'invisible', 'scale-95')
    }
    if (this.hasArrowTarget) {
      this.arrowTarget.classList.remove('rotate-180')
    }
  }

  ensureClosedState() {
    this.isOpen = false
    if (this.hasMenuTarget) {
      this.menuTarget.classList.remove('opacity-100', 'visible', 'scale-100')
      this.menuTarget.classList.add('opacity-0', 'invisible', 'scale-95')
    }
    if (this.hasArrowTarget) {
      this.arrowTarget.classList.remove('rotate-180')
    }
  }

  closeOnClickOutside(event) {
    if (this.isOpen && !this.element.contains(event.target)) {
      this.close()
    }
  }
}
